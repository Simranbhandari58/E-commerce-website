import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { BRAND_INFO } from "../data/products";
import { fetchCategories, fetchProducts } from "../api/client";
import ProductCard from "../components/ProductCard";

export default function HomePage() {
  const { hash } = useLocation();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (hash === "#craft") {
      document.getElementById("craft")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [hash]);

  useEffect(() => {
    let active = true;
    Promise.all([fetchProducts({ featured: true }), fetchCategories()])
      .then(([productsData, categoriesData]) => {
        if (!active) return;
        setFeaturedProducts(productsData.slice(0, 4));
        setCategories(categoriesData);
      })
      .catch(() => {
        // Keep page graceful if API temporarily unavailable
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-card">
            <div className="hero-brand-panel">
              <div className="hero-brand-tag">Est. Artisan Workshop</div>
              <img
                className="hero-crest"
                src="/assets/logo.svg"
                alt="Kesar Kreation Threads Crest"
              />
              <div className="hero-badge-footer">
                Made in India
                <br />
                Boutique &amp; Interior Trade
              </div>
            </div>

            <div className="hero-content">
              <div>
                <div className="eyebrow">{BRAND_INFO.heroSubtitle}</div>
                <h1 className="hero-title">{BRAND_INFO.heroTitle}</h1>
                <div className="gold-rule" />
                <p className="hero-copy">{BRAND_INFO.heroCopy}</p>
                <div className="hero-actions">
                  <Link className="btn btn-primary" to="/products">
                    Browse All 10 Designs
                  </Link>
                  <Link className="btn btn-outline" to="/categories">
                    Explore Categories
                  </Link>
                </div>
              </div>

              <div className="hero-visual">
                <img
                  className="hero-photo"
                  src="/assets/hero-cushions.jpg"
                  alt="Hand-embroidered cotton canvas cushion covers on a linen sofa"
                />
                <div className="craft-pill-bar">
                  <span>
                    <strong>Signature Craft:</strong> Embellished with detail
                  </span>
                  <span>{BRAND_INFO.moqNote}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category Section */}
      {categories.length > 0 && (
        <section className="section section-sand">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="eyebrow">01 / Curated Collections</div>
                <h2 className="section-title">Shop by Category</h2>
                <p className="section-lead">
                  Browse our cotton canvas cushion covers by motif style—tailored for
                  heritage rooms, wildlife accents, and botanical spaces.
                </p>
              </div>
              <Link className="btn btn-outline" to="/categories">
                All Categories &rarr;
              </Link>
            </div>

            <div className="home-category-grid">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/products?category=${encodeURIComponent(cat.name)}`}
                  className="home-category-card"
                >
                  <div className="home-category-thumb">
                    <img src={cat.image} alt={cat.name} />
                    <span className="design-tag">
                      {cat.productCount} {cat.productCount === 1 ? "Design" : "Designs"}
                    </span>
                  </div>
                  <div className="home-category-body">
                    <div className="product-meta">{cat.tagline}</div>
                    <h3>{cat.name}</h3>
                    <span className="home-category-link">Browse designs &rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Cushion Covers */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">02 / Signature Collection</div>
              <h2 className="section-title">
                Designed to be noticed. Made to be treasured.
              </h2>
              <p className="section-lead">
                Select any cushion cover to inspect sizes, craftsmanship specs,
                and add samples or trade quantities directly to your bag.
              </p>
            </div>
            <Link className="btn btn-outline" to="/products">
              View All Products &rarr;
            </Link>
          </div>

          {loading ? (
            <div className="empty-state">Loading featured cushion covers...</div>
          ) : (
            <div className="product-grid">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Artisan & Material Story */}
      <section className="section section-sand" id="craft">
        <div className="container">
          <div className="story-grid">
            <div>
              <img
                className="story-photo"
                src="/assets/artisans.jpg"
                alt="Indian women artisans hand-stitching embroidered cushion covers"
              />
            </div>
            <div>
              <div className="eyebrow">03 / The Hands Behind Every Stitch</div>
              <h2 className="section-title">Made slowly. Made by hand.</h2>
              <p className="section-lead" style={{ marginBottom: "14px" }}>
                In our village workshop, a small team of women brings each
                cotton canvas duck cushion cover to life by hand—securing tiny
                pearls, raised beads, and metallic jardozi borders one stitch at
                a time.
              </p>
              <p style={{ color: "var(--muted)", fontSize: "0.94rem", margin: 0 }}>
                Cotton canvas duck offers a supportive, matte woven texture so
                every motif stands out cleanly on sofas, reading nooks, and
                boutique displays.
              </p>

              <div className="pillars">
                <div className="pillar">
                  <h4>Made in India</h4>
                  <p>Cut, stitched, and finished by our artisan team.</p>
                </div>
                <div className="pillar">
                  <h4>Made to Order</h4>
                  <p>Custom colours, prints, and sizes on request.</p>
                </div>
                <div className="pillar">
                  <h4>UK Wholesale</h4>
                  <p>Samples and trial orders welcome.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="craft-strip">
            {BRAND_INFO.craftTechniques.join(" · ")}
          </div>
        </div>
      </section>

      {/* Standard Sizes */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">04 / Sizes &amp; Customisation</div>
              <h2 className="section-title">Made to fit your collection</h2>
            </div>
            <Link className="btn btn-primary" to="/products">
              Shop the Catalog
            </Link>
          </div>

          <div className="sizes-grid">
            {BRAND_INFO.standardSizes.map((size) => (
              <div className="size-card" key={size.label}>
                <h3>{size.label}</h3>
                <p>{size.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
