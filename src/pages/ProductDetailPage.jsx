import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchProductById, fetchProducts } from "../api/client";
import { useCart } from "../context/CartContext";
import { formatGBP } from "../utils/format";
import ProductCard from "../components/ProductCard";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(1);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    setSelectedSizeIndex(1);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: "smooth" });

    Promise.all([fetchProductById(id), fetchProducts()])
      .then(([item, allItems]) => {
        if (!active) return;
        setProduct(item);
        setRelatedProducts(allItems.filter((p) => p.id !== item.id).slice(0, 4));
      })
      .catch((err) => {
        if (active) setError(err.message || "Could not load product details.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container">
        <div className="empty-state">Loading cushion cover details...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container" style={{ padding: "48px 0" }}>
        <div className="error-banner">{error || "Product not found."}</div>
        <Link className="btn btn-primary" to="/products" style={{ marginTop: "16px" }}>
          Back to Products
        </Link>
      </div>
    );
  }

  const currentSize = product.sizes[selectedSizeIndex] || product.sizes[0];

  function handleAddToBag() {
    addItem(product, selectedSizeIndex, quantity, { openDrawer: true });
  }

  return (
    <div className="container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/categories">Categories</Link>
        <span>/</span>
        <Link to={`/products?category=${encodeURIComponent(product.category)}`}>
          {product.category}
        </Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <section className="product-detail-layout">
        <div className="detail-gallery">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="detail-info">
          <div className="eyebrow">
            Design {product.designNumber} &middot; {product.category}
          </div>
          <h1>{product.name}</h1>
          <div className="detail-price">
            {formatGBP(currentSize.price)}
            <span>per cushion cover ({currentSize.label})</span>
          </div>
          <p className="detail-desc">{product.description}</p>

          <span className="option-label">Select Cushion Size</span>
          <div className="size-options">
            {product.sizes.map((size, idx) => (
              <button
                key={size.label}
                type="button"
                className={`size-btn ${idx === selectedSizeIndex ? "active" : ""}`}
                onClick={() => setSelectedSizeIndex(idx)}
              >
                {size.label}
                <small>
                  {size.cm} &middot; {formatGBP(size.price)}
                </small>
              </button>
            ))}
          </div>

          <span className="option-label">Quantity</span>
          <div className="purchase-row">
            <div className="qty-control">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={handleAddToBag}
            >
              Add to Bag &mdash; {formatGBP(currentSize.price * quantity)}
            </button>

            <Link to="/products" className="btn btn-outline">
              All Designs
            </Link>
          </div>

          <table className="spec-table">
            <tbody>
              <tr>
                <th>Fabric</th>
                <td>{product.fabric}</td>
              </tr>
              <tr>
                <th>Craftsmanship</th>
                <td>{product.craft.join(" · ")}</td>
              </tr>
              <tr>
                <th>Colorway</th>
                <td>{product.colorway}</td>
              </tr>
              <tr>
                <th>Wholesale MOQ</th>
                <td>{product.moq}</td>
              </tr>
              <tr>
                <th>Origin</th>
                <td>Handcrafted in India &middot; Shipping to the UK</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section related-section">
        <div className="section-header">
          <div>
            <div className="eyebrow">Explore More</div>
            <h2 className="section-title">Other Signature Designs</h2>
          </div>
          <Link className="btn btn-outline btn-sm" to="/products">
            All 10 Designs
          </Link>
        </div>

        <div className="product-grid">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
