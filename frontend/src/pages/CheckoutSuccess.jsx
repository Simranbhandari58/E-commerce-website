import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ordersApi } from '../services/api';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../data/products';

function CheckoutSuccess() {
  const { orderId } = useParams();
  const { success } = useToast();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await ordersApi.getById(orderId);
        setOrder(response.data?.order || null);
      } catch {
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };
    if (orderId) fetchOrder();
  }, [orderId]);

  const handleDownloadReceipt = () => {
    if (!order) return;
    const lines = [
      'KESAR KREATION THREADS — ORDER RECEIPT (DEMO)',
      '==============================================',
      `Order Reference: ${order.orderNumber}`,
      `Date: ${new Date(order.createdAt).toLocaleString('en-IN')}`,
      `Status: ${order.status}`,
      '',
      'SHIPPING TO:',
      `${order.shippingAddress.firstName} ${order.shippingAddress.lastName}`,
      order.shippingAddress.street,
      `${order.shippingAddress.city}, ${order.shippingAddress.postcode}`,
      order.shippingAddress.country,
      order.shippingAddress.email,
      '',
      'ITEMS:',
      ...order.items.map(
        i => `- ${i.name} (${i.size}) x ${i.quantity} = ${formatPrice(i.price * i.quantity)}`
      ),
      '',
      `Subtotal: ${formatPrice(order.subtotal)}`,
      `Shipping: ${order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}`,
      `Total: ${formatPrice(order.total)}`,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `KKT-Receipt-${order.orderNumber}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    success('Receipt downloaded');
  };

  if (loading) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="loading" role="status" aria-label="Loading order">
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="empty-state-card">
            <h2>Order Not Found</h2>
            <p>We couldn&apos;t find that order reference in your local order history.</p>
            <Link to="/shop" className="btn btn-primary">Return to Shop</Link>
          </div>
        </div>
      </div>
    );
  }

  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="checkout-page">
      <div className="container">
        <div className="success-header-box">
          <div className="success-check-circle" aria-hidden="true">✓</div>
          <h1>Order Confirmed!</h1>
          <p>Thank you, {order.shippingAddress.firstName}. Your demo order has been saved locally.</p>
          <span className="order-ref-pill">Order #{order.orderNumber}</span>
        </div>

        <div className="checkout-grid">
          <div className="checkout-form">
            <h2 style={{ marginBottom: '20px' }}>Items Ordered ({itemCount})</h2>
            <div className="order-items" style={{ maxHeight: 'none' }}>
              {order.items.map((item, index) => (
                <div key={index} className="order-item">
                  <div className="order-item-image cart-studio-thumb">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="order-item-details">
                    <div className="order-item-name">{item.name}</div>
                    <div className="order-item-meta">
                      {item.size.replace('x', '"×')}" × {item.quantity}
                    </div>
                  </div>
                  <div className="order-item-price">{formatPrice(item.price * item.quantity)}</div>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid var(--cream-dark)', paddingTop: '16px' }}>
              <div className="summary-row">
                <span className="label">Subtotal</span>
                <span className="value">{formatPrice(order.subtotal)}</span>
              </div>
              <div className="summary-row">
                <span className="label">Shipping</span>
                <span className="value">{order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</span>
              </div>
              <div className="summary-row total">
                <span className="label">Total</span>
                <span className="value">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>

          <aside className="order-summary">
            <h2>Shipping Details</h2>
            <address style={{ fontStyle: 'normal', lineHeight: 1.8, color: 'var(--gray)', marginBottom: '24px' }}>
              <strong style={{ color: 'var(--maroon)', display: 'block' }}>
                {order.shippingAddress.firstName} {order.shippingAddress.lastName}
              </strong>
              <div>{order.shippingAddress.street}</div>
              {order.shippingAddress.street2 && <div>{order.shippingAddress.street2}</div>}
              <div>{order.shippingAddress.city}, {order.shippingAddress.postcode}</div>
              <div>{order.shippingAddress.country}</div>
              <div style={{ marginTop: '8px', fontSize: '13px' }}>{order.shippingAddress.email}</div>
            </address>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button type="button" className="btn btn-primary" onClick={handleDownloadReceipt}>
                Download Receipt
              </button>
              <Link to="/shop" className="btn btn-outline">
                Continue Shopping
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default CheckoutSuccess;
