import { useCart } from "../context/CartContext";
import { formatGBP } from "../utils/format";

export default function CartDrawer() {
  const {
    items,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQty,
    removeItem,
    openCheckout,
    showToast
  } = useCart();

  function handleRequestOrder() {
    if (items.length === 0) {
      showToast("Your bag is currently empty");
      return;
    }
    openCheckout();
  }

  return (
    <>
      <div
        className={`drawer-backdrop ${isDrawerOpen ? "open" : ""}`}
        onClick={closeDrawer}
        aria-hidden={!isDrawerOpen}
      />
      <aside
        className={`cart-drawer ${isDrawerOpen ? "open" : ""}`}
        aria-label="Shopping Bag"
        aria-hidden={!isDrawerOpen}
      >
        <div className="drawer-header">
          <h3>Your Bag</h3>
          <button
            className="icon-close"
            type="button"
            onClick={closeDrawer}
            aria-label="Close bag"
          >
            &times;
          </button>
        </div>

        <div className="drawer-items">
          {items.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state-title">Your bag is empty</p>
              <p style={{ fontSize: "0.88rem", margin: 0 }}>
                Explore our handcrafted cotton canvas cushion covers to add a design.
              </p>
            </div>
          ) : (
            items.map((item, idx) => (
              <div className="cart-item" key={`${item.id}-${item.sizeLabel}`}>
                <img src={item.image} alt={item.name} />
                <div>
                  <h4 className="cart-item-title">{item.name}</h4>
                  <div className="cart-item-meta">
                    Design {item.designNumber} &middot; {item.sizeLabel}
                  </div>
                  <div className="cart-item-row">
                    <div className="mini-qty">
                      <button
                        type="button"
                        onClick={() => updateQty(idx, -1)}
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(idx, 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <strong>{formatGBP(item.price * item.qty)}</strong>
                    <button
                      type="button"
                      className="remove-link"
                      onClick={() => removeItem(idx)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="drawer-footer">
          <div className="subtotal-row">
            <span>Subtotal</span>
            <span>{formatGBP(subtotal)}</span>
          </div>
          <p className="price-note" style={{ margin: "0 0 12px" }}>
            Sample &amp; boutique wholesale inquiries require no login.
          </p>
          <button
            className="btn btn-primary"
            type="button"
            style={{ width: "100%" }}
            onClick={handleRequestOrder}
          >
            Request Order / Sample
          </button>
        </div>
      </aside>
    </>
  );
}
