import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ordersApi } from '../services/api';
import { useToast } from '../context/ToastContext';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  formatPrice,
} from '../data/products';

function Checkout() {
  const { items, getSubtotal, getCartData, clearCart, getUnitPrice } = useCart();
  const { user } = useAuth();
  const { success, error } = useToast();
  const navigate = useNavigate();

  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      boutiqueName: user?.boutiqueName || '',
      shippingAddress: user?.address?.street || '',
      shippingAddress2: '',
      shippingCity: user?.address?.city || '',
      shippingPostcode: user?.address?.postcode || '',
      shippingCountry: user?.address?.country || 'India',
      billingSameAsShipping: true,
      paymentMethod: 'bank_transfer',
      notes: '',
      terms: false,
    },
  });

  const subtotal = getSubtotal();
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;
  const billingSameAsShipping = watch('billingSameAsShipping');
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const onSubmit = async (data) => {
    if (items.length === 0) {
      error('Your cart is empty');
      return;
    }

    try {
      const orderData = {
        customer: {
          name: `${data.firstName} ${data.lastName}`.trim(),
          email: data.email,
          phone: data.phone,
          boutiqueName: data.boutiqueName || '',
          country: data.shippingCountry,
        },
        shippingAddress: {
          firstName: data.firstName,
          lastName: data.lastName,
          street: data.shippingAddress,
          street2: data.shippingAddress2 || '',
          city: data.shippingCity,
          postcode: data.shippingPostcode,
          country: data.shippingCountry,
        },
        billingAddress: data.billingSameAsShipping ? null : {
          firstName: data.billingFirstName,
          lastName: data.billingLastName,
          street: data.billingAddress,
          city: data.billingCity,
          postcode: data.billingPostcode,
          country: data.billingCountry,
        },
        items: getCartData().map(item => ({
          product: item.productId,
          designNumber: item.designNumber,
          name: item.name,
          size: item.size,
          quantity: item.quantity,
          price: item.price,
          image: item.image,
        })),
        paymentMethod: data.paymentMethod,
        notes: data.notes,
      };

      const response = await ordersApi.create(orderData);
      const createdOrder = response.data?.order;
      clearCart();

      success('Order placed successfully (saved locally in demo mode).', 'Order Confirmed');
      navigate(`/checkout/success/${createdOrder._id || createdOrder.id}`);
    } catch (err) {
      error(err.response?.data?.message || 'Failed to place order. Please try again.');
    }
  };

  if (items.length === 0) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="empty-state-card">
            <h2>Your Cart is Empty</h2>
            <p>Add some cushion covers to your cart before checking out.</p>
            <Link to="/shop" className="btn btn-primary">Browse Collection</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '32px', color: 'var(--maroon)', marginBottom: '6px' }}>Checkout</h1>
          <p style={{ color: 'var(--gray)' }}>Standalone demo checkout — orders are saved locally in your browser.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="checkout-grid">
            <div className="checkout-form">
              <div className="form-section">
                <h3>Contact Information</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Email Address <span className="required">*</span></label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="you@example.com"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email address' },
                      })}
                    />
                    {errors.email && <p className="form-error">{errors.email.message}</p>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number <span className="required">*</span></label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="+91 98765 43210"
                      {...register('phone', { required: 'Phone number is required' })}
                    />
                    {errors.phone && <p className="form-error">{errors.phone.message}</p>}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Boutique / Studio Name (Optional)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., The Heritage Home Co."
                    {...register('boutiqueName')}
                  />
                </div>
              </div>

              <div className="form-section">
                <h3>Shipping Address</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">First Name <span className="required">*</span></label>
                    <input type="text" className="form-input" {...register('firstName', { required: 'First name is required' })} />
                    {errors.firstName && <p className="form-error">{errors.firstName.message}</p>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name <span className="required">*</span></label>
                    <input type="text" className="form-input" {...register('lastName', { required: 'Last name is required' })} />
                    {errors.lastName && <p className="form-error">{errors.lastName.message}</p>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Address Line 1 <span className="required">*</span></label>
                  <input type="text" className="form-input" placeholder="123 Heritage Lane" {...register('shippingAddress', { required: 'Address is required' })} />
                  {errors.shippingAddress && <p className="form-error">{errors.shippingAddress.message}</p>}
                </div>

                <div className="form-group">
                  <label className="form-label">Address Line 2 (Optional)</label>
                  <input type="text" className="form-input" placeholder="Apartment, suite, landmark" {...register('shippingAddress2')} />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">City <span className="required">*</span></label>
                    <input type="text" className="form-input" {...register('shippingCity', { required: 'City is required' })} />
                    {errors.shippingCity && <p className="form-error">{errors.shippingCity.message}</p>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Postal / PIN Code <span className="required">*</span></label>
                    <input type="text" className="form-input" {...register('shippingPostcode', { required: 'Postal code is required' })} />
                    {errors.shippingPostcode && <p className="form-error">{errors.shippingPostcode.message}</p>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Country <span className="required">*</span></label>
                  <select className="form-select" {...register('shippingCountry', { required: 'Country is required' })}>
                    <option value="India">India</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="United States">United States</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-section">
                <div className="form-group">
                  <label className="checkbox-item">
                    <input
                      type="checkbox"
                      checked={billingSameAsShipping}
                      onChange={(e) => setValue('billingSameAsShipping', e.target.checked)}
                    />
                    <span>Billing address same as shipping</span>
                  </label>
                </div>

                {!billingSameAsShipping && (
                  <div>
                    <h4 style={{ marginBottom: '16px', color: 'var(--maroon)' }}>Billing Address</h4>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">First Name <span className="required">*</span></label>
                        <input type="text" className="form-input" {...register('billingFirstName', { required: !billingSameAsShipping })} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Last Name <span className="required">*</span></label>
                        <input type="text" className="form-input" {...register('billingLastName', { required: !billingSameAsShipping })} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Address <span className="required">*</span></label>
                      <input type="text" className="form-input" {...register('billingAddress', { required: !billingSameAsShipping })} />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">City <span className="required">*</span></label>
                        <input type="text" className="form-input" {...register('billingCity', { required: !billingSameAsShipping })} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Postal Code <span className="required">*</span></label>
                        <input type="text" className="form-input" {...register('billingPostcode', { required: !billingSameAsShipping })} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="form-section">
                <h3>Payment Method (Demo)</h3>
                <div className="payment-options-stack">
                  <label className="payment-option-card">
                    <input type="radio" {...register('paymentMethod')} value="bank_transfer" />
                    <div>
                      <strong>Bank Transfer / UPI</strong>
                      <span>Invoice &amp; transfer details generated on confirmation</span>
                    </div>
                  </label>
                  <label className="payment-option-card">
                    <input type="radio" {...register('paymentMethod')} value="cod" />
                    <div>
                      <strong>Cash on Delivery</strong>
                      <span>Pay upon delivery (available for eligible pincodes)</span>
                    </div>
                  </label>
                  <label className="payment-option-card">
                    <input type="radio" {...register('paymentMethod')} value="credit_account" />
                    <div>
                      <strong>Wholesale Credit Account</strong>
                      <span>For approved boutique partners</span>
                    </div>
                  </label>
                </div>
              </div>

              <div className="form-section">
                <h3>Order Notes (Optional)</h3>
                <textarea
                  className="form-textarea"
                  placeholder="Delivery instructions, gift notes, or custom requests..."
                  {...register('notes')}
                  rows={3}
                />
              </div>

              <div className="form-section">
                <div className="form-group">
                  <label className="checkbox-item">
                    <input
                      type="checkbox"
                      {...register('terms', { required: 'Please accept the terms to place your order' })}
                    />
                    <span>I understand this is a standalone demo checkout and agree to the store terms.</span>
                  </label>
                  {errors.terms && <p className="form-error">{errors.terms.message}</p>}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%', marginTop: '12px' }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Placing Order...' : `Place Order — ${formatPrice(total)}`}
                </button>
              </div>
            </div>

            <aside className="order-summary">
              <h2>Order Summary</h2>

              <div className="order-items">
                {items.map(item => {
                  const unitPrice = getUnitPrice(item.product, item.size);
                  return (
                    <div key={item.id} className="order-item">
                      <div className="order-item-image cart-studio-thumb">
                        <img src={item.product.image} alt={item.product.name} />
                      </div>
                      <div className="order-item-details">
                        <div className="order-item-name">{item.product.name}</div>
                        <div className="order-item-meta">
                          {item.size.replace('x', '"×')}" × {item.quantity}
                        </div>
                      </div>
                      <div className="order-item-price">
                        {formatPrice(unitPrice * item.quantity)}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ borderTop: '1px solid var(--cream-dark)', paddingTop: '16px' }}>
                <div className="summary-row">
                  <span className="label">Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
                  <span className="value">{formatPrice(subtotal)}</span>
                </div>
                <div className="summary-row">
                  <span className="label">Shipping</span>
                  <span className="value">
                    {shipping === 0 ? <span style={{ color: 'var(--success)' }}>Free</span> : formatPrice(shipping)}
                  </span>
                </div>
                <div className="summary-row total">
                  <span className="label">Total</span>
                  <span className="value">{formatPrice(total)}</span>
                </div>
              </div>
            </aside>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
