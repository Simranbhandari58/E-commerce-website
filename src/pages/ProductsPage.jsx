import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchCategories, fetchProducts } from "../api/client";
import ProductCard from "../components/ProductCard";

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryNames, setCategoryNames] = useState(["All"]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const paramCat = searchParams.get("category") || "All";
    setActiveCategory(paramCat);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    fetchCategories()
      .then((cats) => {
        if (active) {
          setCategoryNames(["All", ...cats.map((c) => c.name)]);
        }
      })
      .catch(() => {
        // Keep default All pill if category fetch fails
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    fetchProducts({ category: activeCategory, q: searchQuery })
      .then((items) => {
        if (active) setProducts(items);
      })
      .catch((err) => {
        if (active) setError(err.message || "Could not load products.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeCategory, searchQuery]);

  function handleSelectCategory(category) {
    setActiveCategory(category);
    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  }

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="eyebrow">Designs 01–10</div>
          <h1 className="section-title">Cushion Cover Collection</h1>
          <p>
            Every design is crafted on heavyweight cotton canvas duck and
            available in 16&times;16, 18&times;18, and 20&times;20 in. Click any
            cushion to view full specifications or add straight to your bag.
          </p>
        </div>
      </section>

      <div className="container catalog-main">
        <div className="filter-bar">
          <div className="filter-pills" role="group" aria-label="Filter by category">
            {categoryNames.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-pill ${activeCategory === category ? "active" : ""}`}
                onClick={() => handleSelectCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <input
            className="search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search design or motif..."
            aria-label="Search products"
          />
        </div>

        {error && <div className="error-banner">{error}</div>}

        <div className="product-grid">
          {loading ? (
            <div className="empty-state">Loading cushion covers...</div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              No cushion covers matched your selection.
            </div>
          ) : (
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </div>
    </>
  );
}
