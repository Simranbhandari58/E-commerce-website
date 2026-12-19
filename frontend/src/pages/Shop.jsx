import { useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productsApi, categoriesApi, filtersApi } from '../services/api';
import { useWishlist } from '../context/WishlistContext';
import { getEffectiveUnitPrice } from '../data/products';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';

const PAGE_SIZE = 12;

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filterOptions, setFilterOptions] = useState({ crafts: [], colors: [], sizes: [], priceRange: {} });
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const { getWishlistIds } = useWishlist();
  const wishlistIds = getWishlistIds();

  const filters = useMemo(() => ({
    category: searchParams.get('category') || '',
    craft: searchParams.get('craft') || '',
    color: searchParams.get('color') || '',
    size: searchParams.get('size') || '',
    search: searchParams.get('search') || '',
    sortBy: searchParams.get('sortBy') || 'default',
    inStockOnly: searchParams.get('inStock') === 'true',
    minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : '',
    maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : '',
    featured: searchParams.get('featured') === 'true',
    onSale: searchParams.get('onSale') === 'true',
    wishlistOnly: searchParams.get('wishlist') === 'true',
  }), [searchParams]);

  const currentPage = Math.max(1, parseInt(searchParams.get('page'), 10) || 1);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setFetchError('');
    try {
      const [productsRes, categoriesRes, filtersRes] = await Promise.all([
        productsApi.getAll({ limit: 100 }),
        categoriesApi.getAll(),
        filtersApi.getOptions(),
      ]);

      setProducts(productsRes.data || []);
      setCategories(categoriesRes.data || []);
      setFilterOptions(filtersRes.data || { crafts: [], colors: [], sizes: [], priceRange: {} });
    } catch (error) {
      console.error('Failed to fetch shop data:', error);
      setFetchError('Unable to load products right now. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const selectedCategory = useMemo(() => {
    if (!filters.category) return null;
    return categories.find(cat => cat.slug === filters.category) || null;
  }, [categories, filters.category]);

  const filteredProducts = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    return products.filter(product => {
      const matchesCategory = !filters.category || product.category === filters.category;
      const matchesCraft = !filters.craft || (product.craft || []).some(c => c.toLowerCase().includes(filters.craft.toLowerCase()));
      const matchesColor = !filters.color || (product.colorway || '').toLowerCase().includes(filters.color.toLowerCase());
      const matchesSize = !filters.size || (product.sizes || []).some(s => s.value === filters.size);
      const matchesWishlist = !filters.wishlistOnly || wishlistIds.includes(product.id);

      const minPrice = getEffectiveUnitPrice(product, product.sizes?.[0]?.value);
      const matchesMinPrice = filters.minPrice === '' || minPrice >= Number(filters.minPrice);
      const matchesMaxPrice = filters.maxPrice === '' || minPrice <= Number(filters.maxPrice);

      const matchesSearch = !query ||
        (product.name || '').toLowerCase().includes(query) ||
        (product.designNumber || '').toLowerCase().includes(query) ||
        (product.shortDesc || '').toLowerCase().includes(query) ||
        (product.description || '').toLowerCase().includes(query) ||
        (product.craft || []).some(c => c.toLowerCase().includes(query)) ||
        (product.tags || []).some(t => t.toLowerCase().includes(query)) ||
        (product.colorway || '').toLowerCase().includes(query);

      const matchesStock = !filters.inStockOnly || Number(product.stock) > 0;
      const matchesFeatured = !filters.featured || product.featured;
      const matchesOnSale = !filters.onSale || product.onSale;

      return matchesCategory && matchesCraft && matchesColor && matchesSize &&
        matchesWishlist && matchesMinPrice && matchesMaxPrice && matchesSearch &&
        matchesStock && matchesFeatured && matchesOnSale;
    }).sort((a, b) => {
      const priceA = getEffectiveUnitPrice(a, a.sizes?.[0]?.value);
      const priceB = getEffectiveUnitPrice(b, b.sizes?.[0]?.value);
      switch (filters.sortBy) {
        case 'price-asc': return priceA - priceB;
        case 'price-desc': return priceB - priceA;
        case 'name-asc': return (a.name || '').localeCompare(b.name || '');
        case 'name-desc': return (b.name || '').localeCompare(a.name || '');
        case 'newest': return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || (b.rating || 0) - (a.rating || 0);
        case 'rating': return (b.rating || 0) - (a.rating || 0) || (b.reviewCount || 0) - (a.reviewCount || 0);
        case 'popular': return (b.reviewCount || 0) - (a.reviewCount || 0);
        default:
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
      }
    });
  }, [products, filters, wishlistIds]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, safePage]);

  const updateParams = (updates, resetPage = true) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value === '' || value === false || value === null || value === undefined) {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
    });
    if (resetPage) next.delete('page');
    setSearchParams(next, { replace: true });
  };

  const handleFilterChange = (key, value) => {
    const paramMap = {
      inStockOnly: 'inStock',
      featured: 'featured',
      onSale: 'onSale',
      wishlistOnly: 'wishlist',
    };
    if (paramMap[key]) {
      updateParams({ [paramMap[key]]: value ? 'true' : '' });
      return;
    }
    if (key === 'sortBy' && value === 'default') {
      updateParams({ sortBy: '' });
      return;
    }
    updateParams({ [key]: value });
  };

  const handlePageChange = (page) => {
    const clamped = Math.max(1, Math.min(page, totalPages));
    updateParams({ page: clamped > 1 ? clamped : '' }, false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters = Boolean(
    filters.category || filters.craft || filters.color || filters.size ||
    filters.search || filters.inStockOnly || filters.minPrice !== '' || filters.maxPrice !== '' ||
    filters.featured || filters.onSale || filters.wishlistOnly
  );

  const pageTitle = filters.wishlistOnly
    ? 'Saved Wishlist'
    : selectedCategory
      ? selectedCategory.name
      : filters.onSale
        ? 'Curated Offers'
        : filters.featured
          ? 'Featured Designs'
          : 'Shop Collection';

  const pageSubtitle = filters.wishlistOnly
    ? 'Your saved cushion covers — ready for quick add or checkout'
    : selectedCategory?.description || 'Handcrafted embroidered cotton canvas cushion covers';

  return (
    <div className="shop-page">
      <section className="page-header shop-header-compact">
        <div className="container">
          <div className="page-header-content">
            <h1>{pageTitle}</h1>
            <p>{pageSubtitle}</p>
          </div>
        </div>
      </section>

      <section className="section shop-section">
        <div className="container">
          {/* Quick Category Chip Bar */}
          <div className="shop-category-bar" role="tablist" aria-label="Category quick filter">
            <button
              type="button"
              className={`category-pill ${!filters.category && !filters.onSale && !filters.wishlistOnly ? 'active' : ''}`}
              onClick={() => updateParams({ category: '', onSale: '', wishlist: '' })}
            >
              All ({products.length})
            </button>
            {categories.map(cat => (
              <button
                key={cat.slug}
                type="button"
                className={`category-pill ${filters.category === cat.slug ? 'active' : ''}`}
                onClick={() => updateParams({ category: cat.slug, wishlist: '' })}
              >
                {cat.name} ({cat.productCount})
              </button>
            ))}
            <button
              type="button"
              className={`category-pill pill-sale ${filters.onSale ? 'active' : ''}`}
              onClick={() => updateParams({ onSale: filters.onSale ? '' : 'true', wishlist: '' })}
            >
              On Sale
            </button>
            <button
              type="button"
              className={`category-pill ${filters.wishlistOnly ? 'active' : ''}`}
              onClick={() => updateParams({ wishlist: filters.wishlistOnly ? '' : 'true', category: '' })}
            >
              Saved ({wishlistIds.length})
            </button>
          </div>

          {/* Mobile Filter Toggle + Sort Toolbar */}
          <div className="shop-toolbar">
            <div className="shop-toolbar-left">
              <button
                type="button"
                className="btn btn-sm btn-outline mobile-filter-toggle"
                onClick={() => setMobileFiltersOpen(prev => !prev)}
                aria-expanded={mobileFiltersOpen}
              >
                {mobileFiltersOpen ? 'Hide Filters' : 'Filters'}
                {hasActiveFilters ? ' • Active' : ''}
              </button>
              <p className="shop-result-count">
                <strong>{filteredProducts.length}</strong> {filteredProducts.length === 1 ? 'design' : 'designs'}
                {selectedCategory ? ` in ${selectedCategory.name}` : ''}
                {filters.search ? ` matching “${filters.search}”` : ''}
              </p>
            </div>
            <div className="shop-toolbar-right">
              <label htmlFor="shop-sort-top" className="sort-label">Sort:</label>
              <select
                id="shop-sort-top"
                className="form-select sort-select-compact"
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                aria-label="Sort products"
              >
                <option value="default">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="popular">Most Popular</option>
                <option value="newest">Newest Arrivals</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>

          <div className="shop-layout">
            {/* Sidebar Filters */}
            <aside className={`shop-sidebar ${mobileFiltersOpen ? 'mobile-open' : ''}`}>
              <div className="filter-card">
                <div className="filter-card-header">
                  <h3>Refine</h3>
                  {hasActiveFilters && (
                    <button type="button" className="filter-clear-link" onClick={clearFilters}>
                      Clear all
                    </button>
                  )}
                </div>

                {/* Search */}
                <div className="form-group">
                  <label className="form-label" htmlFor="shop-search">Search</label>
                  <input
                    id="shop-search"
                    type="search"
                    className="form-input"
                    placeholder="Design, color, craft..."
                    value={filters.search}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                    aria-label="Search products"
                  />
                </div>

                {/* Craft Technique */}
                {filterOptions.crafts?.length > 0 && (
                  <div className="form-group">
                    <label className="form-label" htmlFor="shop-craft">Craft Technique</label>
                    <select
                      id="shop-craft"
                      className="form-select"
                      value={filters.craft}
                      onChange={(e) => handleFilterChange('craft', e.target.value)}
                    >
                      <option value="">All Techniques</option>
                      {filterOptions.crafts.map(craft => (
                        <option key={craft} value={craft}>{craft}</option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Colorway */}
                {filterOptions.colors?.length > 0 && (
                  <div className="form-group">
                    <label className="form-label" htmlFor="shop-color">Colorway</label>
                    <select
                      id="shop-color"
                      className="form-select"
                      value={filters.color}
                      onChange={(e) => handleFilterChange('color', e.target.value)}
                    >
                      <option value="">All Colorways</option>
                      {filterOptions.colors.map(color => (
                        <option key={color} value={color}>{color}</option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Size */}
                {filterOptions.sizes?.length > 0 && (
                  <div className="form-group">
                    <label className="form-label" htmlFor="shop-size">Size</label>
                    <select
                      id="shop-size"
                      className="form-select"
                      value={filters.size}
                      onChange={(e) => handleFilterChange('size', e.target.value)}
                    >
                      <option value="">All Sizes</option>
                      {filterOptions.sizes.map(size => (
                        <option key={size} value={size}>{size.replace('x', '" × ')}"</option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Price Range */}
                <div className="form-group">
                  <label className="form-label">Price Range (₹)</label>
                  <div className="price-range-inputs">
                    <input
                      type="number"
                      className="form-input"
                      placeholder={`Min ${filterOptions.priceRange?.min || 0}`}
                      value={filters.minPrice}
                      onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                      min={0}
                      aria-label="Minimum price"
                    />
                    <span aria-hidden="true">–</span>
                    <input
                      type="number"
                      className="form-input"
                      placeholder={`Max ${filterOptions.priceRange?.max || 1000}`}
                      value={filters.maxPrice}
                      onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                      min={0}
                      aria-label="Maximum price"
                    />
                  </div>
                </div>

                {/* Quick Toggles */}
                <div className="filter-toggles">
                  <label className="checkbox-item">
                    <input
                      type="checkbox"
                      checked={filters.inStockOnly}
                      onChange={(e) => handleFilterChange('inStockOnly', e.target.checked)}
                    />
                    <span>In Stock Only</span>
                  </label>
                  <label className="checkbox-item">
                    <input
                      type="checkbox"
                      checked={filters.featured}
                      onChange={(e) => handleFilterChange('featured', e.target.checked)}
                    />
                    <span>Featured Only</span>
                  </label>
                  <label className="checkbox-item">
                    <input
                      type="checkbox"
                      checked={filters.onSale}
                      onChange={(e) => handleFilterChange('onSale', e.target.checked)}
                    />
                    <span>On Sale</span>
                  </label>
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="shop-main">
              {loading ? (
                <div className="loading" role="status" aria-label="Loading products">
                  <div className="spinner"></div>
                </div>
              ) : fetchError ? (
                <div className="empty-state-card">
                  <h3>Failed to load designs</h3>
                  <p>{fetchError}</p>
                  <button type="button" className="btn btn-outline" onClick={fetchData}>Try Again</button>
                </div>
              ) : paginatedProducts.length > 0 ? (
                <>
                  <div className="product-grid storefront-grid shop-product-grid">
                    {paginatedProducts.map(product => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onQuickView={setQuickViewProduct}
                      />
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <nav className="shop-pagination" aria-label="Product pagination">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline"
                        onClick={() => handlePageChange(safePage - 1)}
                        disabled={safePage <= 1}
                      >
                        Previous
                      </button>
                      <span className="shop-pagination-info">
                        Page {safePage} of {totalPages}
                      </span>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline"
                        onClick={() => handlePageChange(safePage + 1)}
                        disabled={safePage >= totalPages}
                      >
                        Next
                      </button>
                    </nav>
                  )}
                </>
              ) : (
                <div className="empty-state-card">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" style={{ margin: '0 auto 16px', opacity: '0.6' }}>
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                  <h3>{filters.wishlistOnly ? 'No saved designs yet' : 'No designs match your filters'}</h3>
                  <p>
                    {filters.wishlistOnly
                      ? 'Tap the heart icon on any cushion cover to save it here.'
                      : 'Try clearing a filter or searching with a different keyword.'}
                  </p>
                  <button type="button" className="btn btn-outline" onClick={clearFilters}>
                    {filters.wishlistOnly ? 'Browse All Designs' : 'Clear All Filters'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}

export default Shop;
