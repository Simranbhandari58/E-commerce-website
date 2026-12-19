import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productsApi, categoriesApi } from '../services/api';
import { FREE_SHIPPING_THRESHOLD, formatPrice } from '../data/products';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';

function Home() {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [saleProducts, setSaleProducts] = useState([]);
  const [heroProducts, setHeroProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    const fetchStorefront = async () => {
      try {
        const [catsRes, featRes, saleRes] = await Promise.all([
          categoriesApi.getAll(),
          productsApi.getFeatured(6),
          productsApi.getOnSale(4),
        ]);
        const featured = featRes.data || [];
        setCategories(catsRes.data || []);
        setFeaturedProducts(featured);
        setSaleProducts(saleRes.data || []);
        setHeroProducts(featured.slice(0, 3));
      } catch (err) {
        console.error('Failed to load storefront data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStorefront();
  }, []);

  return (
    <div className="home-page">
      {/* Split Visual Storefront Hero */}
      <section className="hero storefront-hero" aria-labelledby="hero-title">
        <div className="container storefront-hero-grid">
          <div className="hero-content storefront-hero-copy">
            <span className="hero-eyebrow">Jaipur Artisan Collection · Sample &amp; Wholesale</span>
            <h1 id="hero-title" className="animate-fade-in-up">
              Handcrafted <span>Embroidered</span> Cushion Covers
            </h1>
            <p className="hero-tagline animate-fade-in-up animate-delay-1">
              Heavyweight 320 GSM cotton canvas with zardozi, aari &amp; thread painting.
            </p>
            <div className="hero-buttons animate-fade-in-up animate-delay-2">
              <Link to="/shop" className="btn btn-lg btn-gold">
                Shop Collection
              </Link>
              <Link to="/shop?onSale=true" className="btn btn-lg hero-outline-btn">
                View Offers
              </Link>
            </div>
            <div className="hero-metrics animate-fade-in-up animate-delay-3">
              <div>
                <strong>10+</strong>
                <span>Signature Designs</span>
              </div>
              <div>
                <strong>320 GSM</strong>
                <span>Cotton Canvas</span>
              </div>
              <div>
                <strong>MOQ 10</strong>
                <span>Wholesale Ready</span>
              </div>
            </div>
          </div>

          {heroProducts.length > 0 && (
            <div className="hero-showcase" aria-label="Featured cushion covers preview">
              {heroProducts.map((item, idx) => (
                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  className={`hero-product-tile tile-${idx + 1}`}
                >
                  <img src={item.image} alt={item.name} />
                  <div className="hero-tile-caption">
                    <span>{item.name}</span>
                    <strong>{formatPrice(item.sizes?.[0]?.price)}</strong>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Storefront Trust Strip */}
      <section className="trust-strip" aria-label="Store benefits">
        <div className="container trust-strip-grid">
          <div className="trust-item">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
            </svg>
            <div>
              <strong>Hand Embroidered</strong>
              <span>Made by Jaipur master artisans</span>
            </div>
          </div>
          <div className="trust-item">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="1" y="3" width="15" height="13"></rect>
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
              <circle cx="5.5" cy="18.5" r="2.5"></circle>
              <circle cx="18.5" cy="18.5" r="2.5"></circle>
            </svg>
            <div>
              <strong>Free Shipping {formatPrice(FREE_SHIPPING_THRESHOLD)}+</strong>
              <span>Dispatched in 2–4 business days</span>
            </div>
          </div>
          <div className="trust-item">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
            <div>
              <strong>Hidden YKK Zipper</strong>
              <span>Reinforced seams &amp; gold piping</span>
            </div>
          </div>
          <div className="trust-item">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <polyline points="23 4 23 10 17 10"></polyline>
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
            </svg>
            <div>
              <strong>Samples &amp; Wholesale</strong>
              <span>Single covers or bulk MOQ 10</span>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      {categories.length > 0 && (
        <section className="section category-section" aria-labelledby="categories-title">
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="section-kicker">Browse Collections</span>
                <h2 id="categories-title">Shop by Category</h2>
              </div>
              <Link to="/shop" className="section-link">View All Designs →</Link>
            </div>
            <div className="category-grid">
              {categories.map(cat => (
                <Link
                  key={cat.slug}
                  to={`/shop?category=${encodeURIComponent(cat.slug)}`}
                  className="category-card"
                >
                  <div className="category-card-media">
                    <img src={cat.image} alt={cat.name} loading="lazy" />
                  </div>
                  <div className="category-card-body">
                    <div>
                      <h3>{cat.name}</h3>
                      <p>{cat.productCount} {cat.productCount === 1 ? 'Design' : 'Designs'}</p>
                    </div>
                    <span className="category-arrow" aria-hidden="true">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="section" style={{ background: 'var(--white)' }} aria-labelledby="featured-title">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-kicker">Most Loved</span>
              <h2 id="featured-title">Featured Designs</h2>
            </div>
            <Link to="/shop?featured=true" className="section-link">Explore Featured →</Link>
          </div>
          {loading ? (
            <div className="loading" role="status" aria-label="Loading products">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="product-grid storefront-grid">
              {featuredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}
          <div className="text-center mt-4">
            <Link to="/shop" className="btn btn-secondary">View Complete Collection</Link>
          </div>
        </div>
      </section>

      {/* Seasonal Offers / On Sale */}
      {saleProducts.length > 0 && (
        <section className="section" aria-labelledby="sale-title">
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="section-kicker">Limited Savings</span>
                <h2 id="sale-title">Curated Offers</h2>
              </div>
              <Link to="/shop?onSale=true" className="section-link">Shop All Sale →</Link>
            </div>
            <div className="product-grid storefront-grid">
              {saleProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Wholesale Banner */}
      <section className="section wholesale-cta-banner" aria-labelledby="wholesale-cta-title">
        <div className="container">
          <div className="wholesale-cta-inner">
            <div>
              <span className="hero-eyebrow">Boutiques &amp; Interior Studios</span>
              <h2 id="wholesale-cta-title">Partner with Kesar Kreation Threads</h2>
              <p>
                Flexible MOQs starting at 10 units per design, custom colorways, private labeling,
                and priority production from our Jaipur workshop.
              </p>
            </div>
            <div className="wholesale-cta-actions">
              <Link to="/wholesale" className="btn btn-lg btn-gold">
                Request Wholesale Quote
              </Link>
              <Link to="/about" className="btn btn-lg hero-outline-btn">
                Our Craft Story
              </Link>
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

export default Home;
