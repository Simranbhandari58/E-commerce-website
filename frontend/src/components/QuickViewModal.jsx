import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import {
  formatPrice,
  getCategoryLabel,
  getEffectiveUnitPrice,
  getOriginalUnitPrice,
} from '../data/products';

function QuickViewModal({ product, onClose }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { success, error: showError } = useToast();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    setSelectedImage(0);
    const defaultSize = product.sizes?.find(s => (s.stock ?? 1) > 0 && s.value === '18x18')
      || product.sizes?.find(s => (s.stock ?? 1) > 0)
      || product.sizes?.[0];
    setSelectedSize(defaultSize?.value || '18x18');
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  const gallery = Array.isArray(product.gallery) && product.gallery.length > 0
    ? product.gallery
    : [product.image];
  const sizeOption = product.sizes?.find(s => s.value === selectedSize) || product.sizes?.[0];
  const sizeStock = sizeOption?.stock ?? product.stock ?? 0;
  const unitPrice = getEffectiveUnitPrice(product, selectedSize);
  const originalPrice = getOriginalUnitPrice(product, selectedSize);
  const wishlisted = isInWishlist(product.id);
  const isOutOfStock = sizeStock === 0;

  const handleAdd = async (goCheckout = false) => {
    if (isOutOfStock) {
      showError('This size is currently out of stock');
      return;
    }
    const qty = Math.min(Math.max(1, Number(quantity) || 1), sizeStock);
    await addToCart(product, qty, selectedSize);
    success(`${product.name} (${selectedSize} × ${qty}) added to cart`, 'Added to Cart');
    onClose();
    if (goCheckout) navigate('/checkout');
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product);
    success(
      added ? `${product.name} saved to wishlist` : `${product.name} removed from wishlist`,
      added ? 'Saved' : 'Removed'
    );
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={onClose}
    >
      <div className="quick-view-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close quick view"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="quick-view-grid">
          {/* Gallery */}
          <div className="quick-view-gallery">
            <div className="quick-view-main-img">
              <img src={gallery[selectedImage]} alt={product.name} />
              {product.onSale && product.discountPercent && (
                <span className="product-badge badge-sale quick-view-badge">
                  -{product.discountPercent}%
                </span>
              )}
            </div>
            {gallery.length > 1 && (
              <div className="quick-view-thumbs">
                {gallery.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`quick-view-thumb ${selectedImage === idx ? 'active' : ''}`}
                    onClick={() => setSelectedImage(idx)}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <img src={img} alt={`${product.name} thumbnail ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="quick-view-details">
            <div className="storefront-meta-row" style={{ marginBottom: '6px' }}>
              <span className="product-category">{getCategoryLabel(product.category)}</span>
              <span className={`stock-pill ${isOutOfStock ? 'out' : sizeStock < 15 ? 'low' : 'in'}`}>
                {isOutOfStock ? 'Out of Stock' : sizeStock < 15 ? `Only ${sizeStock} left` : 'In Stock'}
              </span>
            </div>

            <h2 id="quick-view-title" className="quick-view-title">{product.name}</h2>

            <div className="quick-view-submeta">
              <span className="rating-inline">★ {Number(product.rating || 0).toFixed(1)} ({product.reviewCount} reviews)</span>
              <span>•</span>
              <span>{product.designNumber}</span>
            </div>

            <div className="quick-view-price">
              <span className="price-current">{formatPrice(unitPrice)}</span>
              {product.onSale && originalPrice > unitPrice && (
                <span className="price-original">{formatPrice(originalPrice)}</span>
              )}
              <span className="price-unit">/ cover</span>
            </div>

            <p className="quick-view-desc">{product.shortDesc}</p>

            {/* Variant / Size Selector */}
            <div className="quick-view-section">
              <div className="quick-view-label">
                <span>Size</span>
                {sizeOption?.cm && <span className="muted-hint">{sizeOption.cm}</span>}
              </div>
              <div className="size-options" role="radiogroup" aria-label="Select size">
                {product.sizes.map(opt => {
                  const disabled = (opt.stock ?? 1) === 0;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      className={`size-btn ${selectedSize === opt.value ? 'selected' : ''}`}
                      onClick={() => {
                        setSelectedSize(opt.value);
                        setQuantity(prev => Math.min(prev, Math.max(1, opt.stock ?? 1)));
                      }}
                      disabled={disabled}
                      role="radio"
                      aria-checked={selectedSize === opt.value}
                    >
                      {opt.label || opt.value}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity */}
            <div className="quick-view-section">
              <div className="quick-view-label">
                <span>Quantity</span>
                <button
                  type="button"
                  className="moq-preset-btn"
                  onClick={() => setQuantity(Math.min(product.moq || 10, Math.max(1, sizeStock)))}
                  disabled={isOutOfStock || sizeStock < (product.moq || 10)}
                >
                  Set Wholesale MOQ ({product.moq || 10})
                </button>
              </div>
              <div className="quick-view-qty-row">
                <div className="quantity-input">
                  <button
                    type="button"
                    className="quantity-btn"
                    onClick={() => setQuantity(prev => Math.max(1, (Number(prev) || 1) - 1))}
                    disabled={quantity <= 1 || isOutOfStock}
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    className="quantity-value"
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      setQuantity(Number.isNaN(val) ? 1 : Math.min(Math.max(1, val), Math.max(1, sizeStock)));
                    }}
                    min="1"
                    max={Math.max(1, sizeStock)}
                    aria-label="Quantity"
                  />
                  <button
                    type="button"
                    className="quantity-btn"
                    onClick={() => setQuantity(prev => Math.min((Number(prev) || 1) + 1, sizeStock))}
                    disabled={quantity >= sizeStock || isOutOfStock}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <span className="line-total-hint">
                  Total: <strong>{formatPrice(unitPrice * (Number(quantity) || 1))}</strong>
                </span>
              </div>
            </div>

            <div className="quick-view-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleAdd(false)}
                disabled={isOutOfStock}
              >
                {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => handleAdd(true)}
                disabled={isOutOfStock}
              >
                Buy Now
              </button>
              <button
                type="button"
                className={`btn btn-outline wishlist-icon-action ${wishlisted ? 'active' : ''}`}
                onClick={handleWishlist}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                aria-pressed={wishlisted}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>

            <Link to={`/product/${product.id}`} className="quick-view-full-link" onClick={onClose}>
              View Full Product Details &amp; Specifications →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuickViewModal;
