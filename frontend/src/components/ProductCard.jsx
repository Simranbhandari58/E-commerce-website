import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import {
  formatPrice,
  getCategoryLabel,
  getEffectiveUnitPrice,
  getOriginalUnitPrice,
} from '../data/products';

function StarRating({ rating, reviewCount }) {
  const fullStars = Math.round(rating || 0);
  return (
    <div className="product-rating" aria-label={`Rated ${rating} out of 5 from ${reviewCount} reviews`}>
      <span className="stars" aria-hidden="true">
        {[1, 2, 3, 4, 5].map(star => (
          <svg
            key={star}
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill={star <= fullStars ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
        ))}
      </span>
      <span className="rating-text">
        {Number(rating || 0).toFixed(1)} ({reviewCount || 0})
      </span>
    </div>
  );
}

function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { success, error: showError } = useToast();

  if (!product) return null;

  const defaultSize = product.sizes?.find(s => s.value === '18x18')?.value || product.sizes?.[0]?.value || '18x18';
  const minSize = product.sizes?.[0]?.value || defaultSize;
  const maxSize = product.sizes?.[product.sizes.length - 1]?.value || defaultSize;

  const minEffectivePrice = getEffectiveUnitPrice(product, minSize);
  const maxEffectivePrice = getEffectiveUnitPrice(product, maxSize);
  const minOriginalPrice = getOriginalUnitPrice(product, minSize);
  const isOutOfStock = Number(product.stock) === 0;
  const isLowStock = !isOutOfStock && Number(product.stock) < 95;
  const wishlisted = isInWishlist(product.id);
  const discountPct = product.onSale && product.discountPercent
    ? product.discountPercent
    : (product.onSale && minOriginalPrice > minEffectivePrice
      ? Math.round(((minOriginalPrice - minEffectivePrice) / minOriginalPrice) * 100)
      : 0);

  const handleQuickAdd = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) {
      showError('This item is currently out of stock');
      return;
    }
    try {
      await addToCart(product, 1, defaultSize);
      success(`${product.name} (${defaultSize}) added to cart`, 'Added to Cart');
    } catch {
      showError('Failed to add to cart');
    }
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product);
    success(
      added ? `${product.name} saved to wishlist` : `${product.name} removed from wishlist`,
      added ? 'Saved' : 'Removed'
    );
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) onQuickView(product);
  };

  return (
    <article className="product-card storefront-card">
      <div className="product-image storefront-image">
        <Link to={`/product/${product.id}`} className="product-image-link" aria-label={product.name}>
          <img
            src={product.image}
            alt={`${product.name} - ${product.colorway}`}
            loading="lazy"
          />
        </Link>

        {/* Left badge */}
        <div className="badge-stack-left">
          {product.isNew && <span className="product-badge badge-new">New</span>}
          {!product.isNew && product.isBestseller && (
            <span className="product-badge badge-bestseller">Bestseller</span>
          )}
        </div>

        {/* Right badge */}
        <div className="badge-stack-right">
          {isOutOfStock ? (
            <span className="product-badge badge-soldout">Out of Stock</span>
          ) : product.onSale && discountPct > 0 ? (
            <span className="product-badge badge-sale">-{discountPct}%</span>
          ) : isLowStock ? (
            <span className="product-badge badge-low">Low Stock</span>
          ) : null}
        </div>

        {/* Overlay Icon Actions */}
        <div className="card-floating-actions">
          <button
            type="button"
            className={`floating-action-btn wishlist-btn ${wishlisted ? 'active' : ''}`}
            onClick={handleWishlist}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={wishlisted}
            title={wishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          {onQuickView && (
            <button
              type="button"
              className="floating-action-btn"
              onClick={handleQuickView}
              aria-label={`Quick view ${product.name}`}
              title="Quick View"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className="product-info storefront-info">
        <div className="storefront-meta-row">
          <span className="product-category">{getCategoryLabel(product.category)}</span>
          <StarRating rating={product.rating} reviewCount={product.reviewCount} />
        </div>

        <h3 className="product-name">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>

        <div className="product-colorway">
          {product.swatchHex && (
            <span
              className="color-dot"
              style={{ backgroundColor: product.swatchHex }}
              aria-hidden="true"
            />
          )}
          <span>{product.colorway}</span>
        </div>

        <div className="storefront-price-row">
          <div className="product-price">
            <span>{formatPrice(minEffectivePrice)}</span>
            {product.onSale && minOriginalPrice > minEffectivePrice ? (
              <span className="price-original">{formatPrice(minOriginalPrice)}</span>
            ) : maxEffectivePrice > minEffectivePrice ? (
              <span className="price-range"> – {formatPrice(maxEffectivePrice)}</span>
            ) : null}
          </div>
          <span className="product-moq-pill">MOQ {product.moq}</span>
        </div>
      </div>

      <div className="product-actions storefront-actions">
        <button
          type="button"
          className="btn btn-sm btn-primary quick-add-btn"
          onClick={handleQuickAdd}
          disabled={isOutOfStock}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          {isOutOfStock ? 'Sold Out' : 'Quick Add'}
        </button>
        <Link to={`/product/${product.id}`} className="btn btn-sm btn-outline storefront-view-btn">
          View
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
