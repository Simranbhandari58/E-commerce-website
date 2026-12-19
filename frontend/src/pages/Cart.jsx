import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  formatPrice,
} from '../data/products';

function Cart() {
  const {
    items,
    updateQuantity,
    updateSize,
    removeFromCart,
    clearCart,
    getSubtotal,
    getItemCount,
    getUnitPrice,
    getOriginalPrice,
  } = useCart();
  const navigate = useNavigate();

  const subtotal = getSubtotal();
  const itemCount = getItemCount();
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart-empty">
            <div className="cart-empty-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </div>
            <h2 style={{ color: 'var(--maroon)', marginBottom: '12px' }}>Your Cart is Empty</h2>
            <p style={{ color: 'var(--gray)', marginBottom: '24px' }}>
              Explore our handcrafted embroidered cushion covers to add your favourites.
            </p>
            <Link to="/shop" className="btn btn-primary btn-lg">
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px', marginBottom: '32px' }}>
          <div>
            <h1 style={{ fontSize: '32px', color: 'var(--maroon)', marginBottom: '6px' }}>Shopping Cart</h1>
            <p style={{ color: 'var(--gray)' }}>{itemCount} {itemCount === 1 ? 'cover' : 'covers'} in your cart</p>
          </div>
          <button type="button" className="btn btn-sm btn-outline" onClick={clearCart}>
            Clear Cart
          </button>
        </div>

        <div className="cart-grid">
          <div className="cart-items">
            {items.map(item => {
              const unitPrice = getUnitPrice(item.product, item.size);
              const originalPrice = getOriginalPrice(item.product, item.size);
              const imageUrl = item.product.image || item.product.gallery?.[0] || '';
              const sizeOptions = item.product.sizes || [];
              const selectedOpt = sizeOptions.find(s => s.value === item.size);
              const maxStock = selectedOpt?.stock ?? item.product.stock ?? 999;

              return (
                <article key={item.id} className="cart-item">
                  <Link to={`/product/${item.product.id}`} className="cart-item-image cart-studio-thumb">
                    <img src={imageUrl} alt={item.product.name} />
                  </Link>

                  <div className="cart-item-details">
                    <Link to={`/product/${item.product.id}`} className="cart-item-name">
                      {item.product.name}
                    </Link>
                    <div className="cart-item-meta">
                      <span><strong>SKU:</strong> {item.product.designNumber || 'N/A'}</span>
                      <span><strong>Color:</strong> {item.product.colorway}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <label htmlFor={`size-${item.id}`} style={{ fontSize: '12px', color: 'var(--gray)' }}>Size:</label>
                      <select
                        id={`size-${item.id}`}
                        value={item.size}
                        onChange={(e) => updateSize(item.id, e.target.value)}
                        className="cart-size-select"
                      >
                        {(sizeOptions.length > 0 ? sizeOptions : [
                          { value: '16x16', label: '16" × 16"' },
                          { value: '18x18', label: '18" × 18"' },
                          { value: '20x20', label: '20" × 20"' },
                          { value: '24x24', label: '24" × 24"' },
                        ]).map(opt => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label || opt.value}
                          </option>
                        ))}
                      </select>
                      <span style={{ fontSize: '13px', color: 'var(--gray)' }}>
                        {formatPrice(unitPrice)} each
                        {originalPrice > unitPrice && (
                          <span style={{ textDecoration: 'line-through', marginLeft: '6px', opacity: 0.7 }}>
                            {formatPrice(originalPrice)}
                          </span>
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="cart-item-actions">
                    <div className="quantity-input" style={{ borderRadius: '6px' }}>
                      <button
                        type="button"
                        className="quantity-btn"
                        style={{ width: '36px', height: '36px', fontSize: '16px' }}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        className="quantity-value"
                        style={{ width: '48px', height: '36px', fontSize: '14px' }}
                        value={item.quantity}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10) || 1;
                          updateQuantity(item.id, Math.min(Math.max(1, val), maxStock));
                        }}
                        min="1"
                        max={maxStock}
                        aria-label="Quantity"
                      />
                      <button
                        type="button"
                        className="quantity-btn"
                        style={{ width: '36px', height: '36px', fontSize: '16px' }}
                        onClick={() => updateQuantity(item.id, Math.min(item.quantity + 1, maxStock))}
                        disabled={item.quantity >= maxStock}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <div className="cart-item-price">
                      {formatPrice(unitPrice * item.quantity)}
                    </div>

                    <button
                      type="button"
                      className="btn btn-sm btn-outline"
                      onClick={() => removeFromCart(item.id)}
                      style={{ padding: '8px', minWidth: 'auto' }}
                      aria-label={`Remove ${item.product.name}`}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            {/* Free shipping progress */}
            <div className="shipping-progress-box">
              <p>
                {remainingForFreeShipping > 0
                  ? <>Add <strong>{formatPrice(remainingForFreeShipping)}</strong> more for <strong>Free Shipping</strong></>
                  : <strong style={{ color: 'var(--success)' }}>You&apos;ve unlocked Free Shipping!</strong>}
              </p>
              <div className="shipping-progress-track">
                <div className="shipping-progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>

            <div className="summary-row">
              <span className="label">Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
              <span className="value">{formatPrice(subtotal)}</span>
            </div>

            <div className="summary-row">
              <span className="label">Shipping</span>
              <span className="value">
                {shipping === 0
                  ? <span style={{ color: 'var(--success)' }}>Free</span>
                  : formatPrice(shipping)}
              </span>
            </div>

            <div className="summary-row total">
              <span className="label">Total</span>
              <span className="value">{formatPrice(total)}</span>
            </div>

            <button
              type="button"
              className="btn btn-primary checkout-btn btn-lg"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </button>

            <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px', color: 'var(--gray)' }}>
              <Link to="/shop" style={{ color: 'var(--gold)', fontWeight: '500' }}>
                ← Continue Shopping
              </Link>
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Cart;
