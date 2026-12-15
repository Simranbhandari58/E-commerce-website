import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchCategories } from "../api/client";
import { BRAND_INFO } from "../data/products";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetchCategories()
      .then((data) => {
        if (active) setCategories(data);
      })
      .catch((err) => {
        if (active) setError(err.message || "Could not load categories.");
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
      <section className="page-banner">
        <div className="container">
          <div className="eyebrow">Curated Collections</div>
          <h1 className="section-title">Shop by Category</h1>
          <p>
            Explore our handcrafted cotton canvas cushion covers organized by
            motif family—from architectural heritage to royal wildlife and
            botanical lotus embroidery.
          </p>
        </div>
      </section>

      <div className="container catalog-main" style={{ paddingTop: "38px" }}>
        {loading && (
          <div className="empty-state">Loading cushion categories...</div>
        )}
        {error && <div className="error-banner">{error}</div>}

        {!loading && !error && (
          <div className="category-page-grid">
            {categories.map((cat) => (
              <article className="category-card" key={cat.slug}>
                <Link
                  className="category-hero-link"
                  to={`/products?category=${encodeURIComponent(cat.name)}`}
                >
                  <img src={cat.image} alt={cat.name} />
                  <span className="design-tag">
                    {cat.productCount} {cat.productCount === 1 ? "Design" : "Designs"}
                  </span>
                </Link>

                <div className="category-body">
                  <div className="product-meta">{cat.tagline}</div>
                  <h2 className="category-title">{cat.name}</h2>
                  <p className="category-desc">{cat.description}</p>

                  {cat.previewProducts?.length > 0 && (
                    <div className="category-preview-strip">
                      {cat.previewProducts.map((item) => (
                        <Link
                          key={item.id}
                          to={`/products/${item.id}`}
                          className="preview-chip"
                          title={`View ${item.name}`}
                        >
                          <img src={item.image} alt={item.name} />
                          <span>{item.name}</span>
                        </Link>
                      ))}
                    </div>
                  )}

                  <div className="category-actions">
                    <Link
                      className="btn btn-primary"
                      to={`/products?category=${encodeURIComponent(cat.name)}`}
                    >
                      Explore {cat.name} &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="craft-strip" style={{ marginTop: "48px" }}>
          {BRAND_INFO.craftTechniques.join(" · ")}
        </div>
      </div>
    </>
  );
}
