import { Link, NavLink } from "react-router-dom";
import { BRAND_INFO } from "../data/products";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { totalCount, openDrawer } = useCart();

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link className="brand" to="/">
          <img
            className="brand-logo"
            src="/assets/logo.svg"
            alt="Kesar Kreation Threads logo"
          />
          <div className="brand-text">
            <span className="brand-name">{BRAND_INFO.name}</span>
            <span className="brand-sub">{BRAND_INFO.tagline}</span>
          </div>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/categories"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Categories
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Products
          </NavLink>
          <Link className="nav-link" to="/#craft">
            Our Craft
          </Link>
          <button
            className="cart-btn"
            type="button"
            onClick={openDrawer}
            aria-label={`Open shopping bag with ${totalCount} items`}
          >
            Bag <span className="cart-count">{totalCount}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
