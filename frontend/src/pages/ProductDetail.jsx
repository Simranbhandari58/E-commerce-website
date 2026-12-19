import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productsApi } from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import {
  formatPrice,
  getCategoryLabel,
  getEffectiveUnitPrice,
  getOriginalUnitPrice,
} from '../data/products';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { success, error: showError } = useToast();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('18x18');
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setProduct(null);
    setRelatedProducts([]);
    setSelectedImage(0);

    const fetchProduct = async () => {
      try {
        const response = await productsApi.getById(id);
        if (cancelled) return;

        // Supports both localProductsApi ({ data: product }) and backend ({ data: { product } })
        const loadedProduct = response.data?.product || response.data || null;
        setProduct(loadedProduct);

        if (loadedProduct) {
          const preferred = loadedProduct.sizes?.find(s => s.value === '18x18' && (s.stock ?? 1) > 0)
            || loadedProduct.sizes?.find(s => (s.stock ?? 1) > 0)
            || loadedProduct.sizes?.[0];
          setSelectedSize(preferred?.value || preferred?.size || '18x18');
          setQuantity(1);

          try {
            const relRes = await productsApi.getRelated(loadedProduct.id || id, 4);
            if (!cancelled) setRelatedProducts(relRes.data || []);
          } catch {
            if (!cancelled) setRelatedProducts([]);
          }
        }
      } catch (err) {
        if (!cancelled) {
          console.error('Failed to fetch product:', err);
          showError('Product not found');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchProduct();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return () => {
      cancelled = true;
    };
  }, [id, showError]);

  const gallery = useMemo(() => {
    if (!product) return [];
    if (Array.isArray(product.gallery) && product.gallery.length > 0) return product.gallery;
    if (product.image) return [product.image];
    return [];
  }, [product]);

  const sizeOptions = useMemo(() => {
    if (!product?.sizes?.length) return [];
    return product.sizes.map(opt => ({
      value: opt.value || opt.size,
      label: opt.label || opt.value || opt.size,
      cm: opt.cm || opt.dimensions?.cm || '',
      stock: opt.stock !== undefined ? Number(opt.stock) : Number(product.stock || 0),
    }));
  }, [product]);

  const selectedSizeOption = sizeOptions.find(opt => opt.value === selectedSize) || sizeOptions[0];
  const selectedSizeStock = selectedSizeOption?.stock ?? 0;
  const unitPrice = product ? getEffectiveUnitPrice(product, selectedSize) : 0;
  const originalUnitPrice = product ? getOriginalUnitPrice(product, selectedSize) : 0;
  const isOutOfStock = selectedSizeStock === 0;
  const moq = Math.max(1, Number(product?.moq) || 10);
  const wishlisted = product ? isInWishlist(product.id) : false;
  const discountPct = product?.onSale && originalUnitPrice > unitPrice
    ? Math.round(((originalUnitPrice - unitPrice) / originalUnitPrice) * 100)
    : (product?.discountPercent || 0);

  const handleSizeSelect = (option) => {
    setSelectedSize(option.value);
    if (option.stock > 0) {
      setQuantity(prev => Math.min(Math.max(1, Number(prev) || 1), option.stock));
    } else {
      setQuantity(1);
    }
  };

  const handleAddToCart = async (goToCheckout = false) => {
    if (!product || isOutOfStock) {
      showError('Selected size is out of stock');
      return;
    }
    const numericQty = Math.min(Math.max(1, parseInt(quantity, 10) || 1), selectedSizeStock);
    setAdding(true);
    try {
      await addToCart(product, numericQty, selectedSize);
      success(`${product.name} (${selectedSize} × ${numericQty}) added to cart`, 'Added to Cart');
      if (goToCheckout) navigate('/checkout');
    } catch {
      showError('Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  const handleWishlist = () => {
    if (!product) return;
    const added = toggleWishlist(product);
    success(
      added ? `${product.name} saved to wishlist` : `${product.name} removed from wishlist`,
      added ? 'Saved' : 'Removed'
    );
  };

  if (loading) {
    return (
      <div className="product-detail">
        <div className="container">
          <div className="loading" role="status" aria-label="Loading product">
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail">
        <div className="container">
          <div className="empty-state-card">
            <h2>Product Not Found</h2>
            <p>The cushion cover you&apos;re looking for doesn&apos;t exist or has been removed.</p>
            <Link to="/shop" className="btn btn-primary">Browse Collection</Link>
          </div>
        </div>
      </div>
    );
  }

  const displayQty = parseInt(quantity, 10) || 1;
  const lineTotal = unitPrice * displayQty;

  return (
    <div className="product-detail">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb" style={{ marginBottom: '28px', fontSize: '14px', color: 'var(--gray)' }} aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span className="breadcrumb-sep" aria-hidden="true">›</span>
          <Link to="/shop">Shop</Link>
          <span className="breadcrumb-sep" aria-hidden="true">›</span>
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`}>
            {getCategoryLabel(product.category)}
          </Link>
          <span className="breadcrumb-sep" aria-hidden="true">›</span>
          <span style={{ color: 'var(--maroon)', fontWeight: '500' }}>{product.name}</span>
        </nav>

        <div className="product-detail-grid">
          {/* Gallery */}
          <div className="product-gallery">
            <div className="main-image detail-studio-frame">
              <img src={gallery[selectedImage]} alt={`${product.name} - View ${selectedImage + 1}`} />
              <div className="badge-stack-left">
                {product.isNew && <span className="product-badge badge-new">New</span>}
                {product.isBestseller && !product.isNew && (
                  <span className="product-badge badge-bestseller">Bestseller</span>
                )}
              </div>
              {product.onSale && discountPct > 0 && (
                <div className="badge-stack-right">
                  <span className="product-badge badge-sale">-{discountPct}% OFF</span>
                </div>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="thumbnails" role="group" aria-label="Product gallery">
                {gallery.map((img, idx) => (
                  <button
                    type="button"
                    key={idx}
                    className={`thumbnail detail-thumb ${selectedImage === idx ? 'active' : ''}`}
                    onClick={() => setSelectedImage(idx)}
                    aria-label={`View image ${idx + 1}`}
                    aria-current={selectedImage === idx ? 'true' : 'false'}
                  >
                    <img src={img} alt={`${product.name} thumbnail ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="product-info-panel">
            <div className="storefront-meta-row" style={{ marginBottom: '8px' }}>
              <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="product-category">
                {getCategoryLabel(product.category)}
              </Link>
              <span className={`stock-pill ${isOutOfStock ? 'out' : selectedSizeStock < 15 ? 'low' : 'in'}`}>
                {isOutOfStock ? 'Out of Stock' : selectedSizeStock < 15 ? `Low Stock · ${selectedSizeStock} left` : `In Stock · ${selectedSizeStock} ready`}
              </span>
            </div>

            <h1>{product.name}</h1>

            <div className="detail-rating-row">
              <span className="stars" aria-hidden="true">
                {'★'.repeat(Math.round(product.rating || 5))}{'☆'.repeat(Math.max(0, 5 - Math.round(product.rating || 5)))}
              </span>
              <strong>{Number(product.rating || 0).toFixed(1)}</strong>
              <span className="muted-hint">({product.reviewCount} reviews)</span>
              <span className="muted-hint">• SKU: {product.designNumber}</span>
            </div>

            {/* Pricing */}
            <div className="detail-price-box">
              <div className="detail-price-main">
                <span className="price-current">{formatPrice(unitPrice)}</span>
                {product.onSale && originalUnitPrice > unitPrice && (
                  <>
                    <span className="price-original">{formatPrice(originalUnitPrice)}</span>
                    <span className="save-pill">Save {discountPct}%</span>
                  </>
                )}
              </div>
              <p className="detail-price-note">
                Price per cushion cover (insert not included) · Wholesale MOQ: {moq} units
              </p>
            </div>

            <p className="product-description">{product.description}</p>

            {/* Colorway */}
            <div className="detail-colorway-row">
              <span className="detail-field-label">Colorway:</span>
              {product.swatchHex && (
                <span className="color-dot large" style={{ backgroundColor: product.swatchHex }} aria-hidden="true" />
              )}
              <strong>{product.colorway}</strong>
            </div>

            {/* Size Selector */}
            <div className="size-selector">
              <div className="quick-view-label">
                <span className="form-label" style={{ marginBottom: 0 }}>Select Size</span>
                {selectedSizeOption?.cm && <span className="muted-hint">{selectedSizeOption.cm}</span>}
              </div>
              <div className="size-options" role="radiogroup" aria-label="Cushion cover size">
                {sizeOptions.map(option => (
                  <button
                    type="button"
                    key={option.value}
                    className={`size-btn ${selectedSize === option.value ? 'selected' : ''}`}
                    onClick={() => handleSizeSelect(option)}
                    role="radio"
                    aria-checked={selectedSize === option.value}
                    disabled={option.stock === 0}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="quantity-selector">
              <label className="form-label" htmlFor="detail-qty" style={{ marginBottom: 0 }}>Quantity</label>
              <div className="quantity-input">
                <button
                  type="button"
                  className="quantity-btn"
                  onClick={() => setQuantity(prev => Math.max(1, (parseInt(prev, 10) || 1) - 1))}
                  disabled={displayQty <= 1 || isOutOfStock}
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <input
                  id="detail-qty"
                  type="number"
                  className="quantity-value"
                  value={quantity}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    setQuantity(e.target.value === '' ? '' : Math.min(Math.max(1, val || 1), Math.max(1, selectedSizeStock)));
                  }}
                  onBlur={() => {
                    const val = parseInt(quantity, 10);
                    if (Number.isNaN(val) || val < 1) setQuantity(1);
                    else if (selectedSizeStock > 0 && val > selectedSizeStock) setQuantity(selectedSizeStock);
                  }}
                  min="1"
                  max={Math.max(1, selectedSizeStock)}
                  aria-label="Quantity"
                />
                <button
                  type="button"
                  className="quantity-btn"
                  onClick={() => setQuantity(prev => Math.min((parseInt(prev, 10) || 1) + 1, selectedSizeStock))}
                  disabled={displayQty >= selectedSizeStock || isOutOfStock}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                className="moq-preset-btn"
                onClick={() => setQuantity(Math.min(moq, Math.max(1, selectedSizeStock)))}
                disabled={isOutOfStock || selectedSizeStock < moq}
              >
                Wholesale Pack ({moq})
              </button>
              <span className="line-total-hint">
                Subtotal: <strong>{formatPrice(lineTotal)}</strong>
              </span>
            </div>

            {/* Actions */}
            <div className="product-detail-actions">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => handleAddToCart(false)}
                disabled={adding || isOutOfStock}
                style={{ flex: 1, minWidth: '170px' }}
              >
                {isOutOfStock ? 'Out of Stock' : adding ? 'Adding...' : 'Add to Cart'}
              </button>
              <button
                type="button"
                className="btn btn-gold btn-lg"
                onClick={() => handleAddToCart(true)}
                disabled={adding || isOutOfStock}
                style={{ flex: 1, minWidth: '150px' }}
              >
                Buy Now
              </button>
              <button
                type="button"
                className={`btn btn-outline btn-lg wishlist-icon-action ${wishlisted ? 'active' : ''}`}
                onClick={handleWishlist}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                aria-pressed={wishlisted}
                title={wishlisted ? 'Saved to Wishlist' : 'Save to Wishlist'}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>

            {/* Specifications */}
            <div className="product-specs" style={{ marginTop: '32px' }}>
              <h3 className="spec-title">Craft &amp; Specifications</h3>
              <div className="spec-grid">
                <div className="spec-item">
                  <span className="spec-label">Fabric</span>
                  <span className="spec-value">{product.fabric}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Technique</span>
                  <span className="spec-value">{(product.craft || []).join(', ')}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Closure</span>
                  <span className="spec-value">{product.closure || 'Concealed YKK zipper'}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Care</span>
                  <span className="spec-value">{product.care || 'Dry clean recommended'}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Origin</span>
                  <span className="spec-value">{product.origin || 'Jaipur, Rajasthan'}</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Dispatch</span>
                  <span className="spec-value">{product.leadTime || '2–4 business days'}</span>
                </div>
              </div>
            </div>

            <div className="detail-wholesale-strip">
              <span>Ordering 10+ units or custom colors for your boutique?</span>
              <Link to="/wholesale">Request Wholesale Quote →</Link>
            </div>
          </div>
        </div>

        {/* Related Designs */}
        {relatedProducts.length > 0 && (
          <section className="section" style={{ paddingBottom: 0 }} aria-labelledby="related-products-title">
            <div className="section-header-row">
              <div>
                <span className="section-kicker">Complete the Look</span>
                <h2 id="related-products-title">You May Also Like</h2>
              </div>
              <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="section-link">
                View Collection →
              </Link>
            </div>
            <div className="product-grid storefront-grid">
              {relatedProducts.map(rel => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}

export default ProductDetail;
