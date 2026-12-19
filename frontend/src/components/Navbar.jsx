import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { categoriesApi, productsApi } from '../services/api';
import { formatPrice, getEffectiveUnitPrice } from '../data/products';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const { getItemCount } = useCart();
  const { getWishlistCount } = useWishlist();
  const { isAuthenticated, logout, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const shopMenuRef = useRef(null);
  const userMenuRef = useRef(null);
  const searchRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const fetchCategories = async () => {
      try {
        const response = await categoriesApi.getAll();
        const raw = response.data || [];
        const normalized = raw
          .map(cat => ({
            slug: cat.slug || cat._id || cat.name,
            name: cat.name || cat._id,
            count: cat.productCount ?? cat.count ?? null,
          }))
          .filter(cat => Boolean(cat.name));
        if (!cancelled) setCategories(normalized);
      } catch {
        // Keep primary Shop link functional
      }
    };
    fetchCategories();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!searchOpen || searchQuery.trim().length < 2) {
      setSearchResults([]);
      return;
    }
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const res = await productsApi.getAll({ search: searchQuery.trim(), limit: 5 });
        if (!cancelled) setSearchResults(res.data || []);
      } catch {
        if (!cancelled) setSearchResults([]);
      }
    }, 150);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchQuery, searchOpen]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setShopMenuOpen(false);
    setUserMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  // Close menus on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (shopMenuRef.current && !shopMenuRef.current.contains(event.target)) {
        setShopMenuOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setShopMenuOpen(false);
        setUserMenuOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/shop', label: 'Shop', hasDropdown: true },
    { path: '/about', label: 'Our Craft' },
    { path: '/wholesale', label: 'Wholesale' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const activeCategory = new URLSearchParams(location.search).get('category') || '';
  const itemCount = getItemCount();
  const wishlistCount = getWishlistCount();

  const closeAllMenus = () => {
    setMobileMenuOpen(false);
    setShopMenuOpen(false);
    setUserMenuOpen(false);
    setSearchOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/shop?search=${encodeURIComponent(trimmed)}`);
      setSearchOpen(false);
    } else {
      navigate('/shop');
      setSearchOpen(false);
    }
  };

  const handleLogout = () => {
    closeAllMenus();
    logout();
  };

  const canAccessDashboard = user?.role === 'seller' || user?.role === 'admin';

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-inner">
        <Link to="/" className="logo" aria-label="Kesar Kreation Threads - Home" onClick={closeAllMenus}>
          Kesar Kreation <span>Threads</span>
        </Link>

        <nav id="main-navigation" className={`nav ${mobileMenuOpen ? 'open' : ''}`} role="navigation" aria-label="Main navigation">
          <ul className="nav-list">
            {navLinks.map(link => (
              link.hasDropdown && categories.length > 0 ? (
                <li
                  key={link.path}
                  ref={shopMenuRef}
                  className={`nav-item-dropdown ${shopMenuOpen ? 'open' : ''}`}
                  onMouseEnter={() => {
                    if (window.innerWidth > 992) setShopMenuOpen(true);
                  }}
                  onMouseLeave={() => {
                    if (window.innerWidth > 992) setShopMenuOpen(false);
                  }}
                >
                  <div className="nav-dropdown-trigger">
                    <Link
                      to={link.path}
                      className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                      onClick={closeAllMenus}
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      className="nav-dropdown-toggle"
                      aria-expanded={shopMenuOpen}
                      aria-haspopup="menu"
                      aria-label="Toggle shop categories"
                      onClick={() => setShopMenuOpen(prev => !prev)}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </button>
                  </div>
                  {shopMenuOpen && (
                    <ul className="nav-dropdown-menu" role="menu" aria-label="Shop categories">
                      <li role="none">
                        <Link
                          to="/shop"
                          role="menuitem"
                          className={`nav-dropdown-item ${location.pathname === '/shop' && !activeCategory ? 'active' : ''}`}
                          onClick={closeAllMenus}
                        >
                          All Cushion Covers
                        </Link>
                      </li>
                      {categories.map(cat => (
                        <li key={cat.slug} role="none">
                          <Link
                            to={`/shop?category=${encodeURIComponent(cat.slug)}`}
                            role="menuitem"
                            className={`nav-dropdown-item ${activeCategory === cat.slug ? 'active' : ''}`}
                            onClick={closeAllMenus}
                          >
                            <span>{cat.name}</span>
                            {cat.count !== null && <span className="nav-dropdown-count">{cat.count}</span>}
                          </Link>
                        </li>
                      ))}
                      <li role="none" className="nav-dropdown-divider">
                        <Link to="/shop?onSale=true" role="menuitem" className="nav-dropdown-item" onClick={closeAllMenus}>
                          <span>On Sale</span>
                          <span className="nav-dropdown-tag">Save</span>
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>
              ) : (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                    onClick={closeAllMenus}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            ))}
          </ul>

          <div className="nav-actions">
            {/* Search Toggle & Dropdown */}
            <div ref={searchRef} className="nav-search-wrap">
              <button
                type="button"
                className="nav-icon-btn"
                aria-label="Search products"
                aria-expanded={searchOpen}
                onClick={() => setSearchOpen(prev => !prev)}
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <span className="mobile-nav-label">Search</span>
              </button>

              {searchOpen && (
                <div className="nav-search-popover">
                  <form onSubmit={handleSearchSubmit} className="nav-search-form">
                    <input
                      ref={searchInputRef}
                      type="search"
                      className="form-input nav-search-input"
                      placeholder="Search lotus, peacock, zardozi..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      aria-label="Search cushion covers"
                    />
                    <button type="submit" className="btn btn-sm btn-primary">Go</button>
                  </form>
                  {searchResults.length > 0 && (
                    <div className="nav-search-results">
                      {searchResults.map(item => (
                        <Link
                          key={item.id}
                          to={`/product/${item.id}`}
                          className="nav-search-result-item"
                          onClick={closeAllMenus}
                        >
                          <img src={item.image} alt={item.name} />
                          <div>
                            <strong>{item.name}</strong>
                            <span>{formatPrice(getEffectiveUnitPrice(item, item.sizes?.[0]?.value))}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                  {searchQuery.trim().length >= 2 && searchResults.length === 0 && (
                    <p className="nav-search-empty">No matching designs found</p>
                  )}
                </div>
              )}
            </div>

            {/* Wishlist */}
            <Link
              to="/shop?wishlist=true"
              className="nav-icon-btn"
              aria-label={`Saved Wishlist (${wishlistCount} items)`}
              onClick={closeAllMenus}
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill={wishlistCount > 0 ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              <span className="mobile-nav-label">Wishlist</span>
              {wishlistCount > 0 && <span className="cart-count wishlist-count">{wishlistCount}</span>}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="nav-icon-btn"
              aria-label={`Shopping Cart (${itemCount} items)`}
              onClick={closeAllMenus}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span className="mobile-nav-label">Cart</span>
              <span className="cart-count">{itemCount}</span>
            </Link>

            {/* Account */}
            {isAuthenticated ? (
              <div ref={userMenuRef} className="nav-user-menu">
                <button
                  type="button"
                  className="nav-icon-btn"
                  aria-label="Account Menu"
                  aria-expanded={userMenuOpen}
                  aria-haspopup="menu"
                  onClick={() => setUserMenuOpen(prev => !prev)}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                  <span className="mobile-nav-label">{user?.name || 'Account'}</span>
                </button>
                {userMenuOpen && (
                  <div className="nav-dropdown-menu nav-user-dropdown" role="menu" aria-label="Account menu">
                    <div className="nav-user-summary">
                      <strong>{user?.name || 'Account'}</strong>
                      {user?.email && <span>{user.email}</span>}
                    </div>
                    <Link to="/cart" role="menuitem" className="nav-dropdown-item" onClick={closeAllMenus}>
                      Shopping Cart ({itemCount})
                    </Link>
                    <Link to="/shop?wishlist=true" role="menuitem" className="nav-dropdown-item" onClick={closeAllMenus}>
                      Saved Wishlist ({wishlistCount})
                    </Link>
                    {canAccessDashboard && (
                      <Link to="/seller" role="menuitem" className="nav-dropdown-item" onClick={closeAllMenus}>
                        Dashboard
                      </Link>
                    )}
                    <button type="button" role="menuitem" className="nav-dropdown-item nav-dropdown-btn" onClick={handleLogout}>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn btn-sm btn-primary" onClick={closeAllMenus}>
                Login
              </Link>
            )}
          </div>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="main-navigation"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileMenuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
