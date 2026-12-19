import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { BRAND_INFO } from "../data/products";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { totalCount, openDrawer } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    setMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link className="brand" to="/" onClick={closeMobileMenu}>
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
            onClick={closeMobileMenu}
          >
            Home
          </NavLink>
          <NavLink
            to="/categories"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            onClick={closeMobileMenu}
          >
            Categories
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            onClick={closeMobileMenu}
          >
            Products
          </NavLink>
          <Link className="nav-link" to="/#craft" onClick={closeMobileMenu}>
            Our Craft
          </Link>
          {isAuthenticated ? (
            <>
              <Link
                to="/account"
                className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                onClick={closeMobileMenu}
              >
                My Account
              </Link>
              <button
                className="nav-link btn-logout"
                type="button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
              onClick={closeMobileMenu}
            >
              Login
            </NavLink>
          )}
          <button
            className="cart-btn"
            type="button"
            onClick={openDrawer}
            aria-label={`Open shopping bag with ${totalCount} items`}
          >
            Bag <span className="cart-count">{totalCount}</span>
          </button>
        </nav>

        <button
          className="mobile-menu-btn"
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={toggleMobileMenu}
        >
          <span className="hamburger"></span>
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!mobileMenuOpen}>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `mobile-nav-link ${isActive ? "active" : ""}`}
            onClick={closeMobileMenu}
          >
            Home
          </NavLink>
          <NavLink
            to="/categories"
            className={({ isActive }) => `mobile-nav-link ${isActive ? "active" : ""}`}
            onClick={closeMobileMenu}
          >
            Categories
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) => `mobile-nav-link ${isActive ? "active" : ""}`}
            onClick={closeMobileMenu}
          >
            Products
          </NavLink>
          <Link
            className="mobile-nav-link"
            to="/#craft"
            onClick={closeMobileMenu}
          >
            Our Craft
          </Link>
          {isAuthenticated ? (
            <>
              <Link
                to="/account"
                className={({ isActive }) => `mobile-nav-link ${isActive ? "active" : ""}`}
                onClick={closeMobileMenu}
              >
                My Account
              </Link>
              <button
                className="mobile-nav-link"
                type="button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) => `mobile-nav-link ${isActive ? "active" : ""}`}
              onClick={closeMobileMenu}
            >
              Login
            </NavLink>
          )}
          <button
            className="btn btn-primary mobile-nav-cta"
            type="button"
            onClick={openDrawer}
          >
            Bag ({totalCount})
          </button>
        </nav>
      </div>
    </header>
  );
}
