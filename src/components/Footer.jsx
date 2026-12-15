import { Link } from "react-router-dom";
import { BRAND_INFO } from "../data/products";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">{BRAND_INFO.name}</div>
          <div className="footer-meta">
            Handcrafted Cotton Canvas Cushion Covers &middot; Made in India &middot; Shipping to the UK
          </div>
        </div>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/products">Products</Link>
          <Link to="/products/taj-mahal-heritage">Product Details</Link>
        </div>
      </div>
    </footer>
  );
}
