import { useState } from "react";
import { submitOrderRequest } from "../api/client";
import { useCart } from "../context/CartContext";

export default function CheckoutModal() {
  const { items, isCheckoutOpen, closeCheckout, clearCart } = useCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedOrder, setSubmittedOrder] = useState(null);

  if (!isCheckoutOpen) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const order = await submitOrderRequest({
        buyerName: name.trim(),
        buyerEmail: email.trim(),
        notes: notes.trim(),
        items
      });
      setSubmittedOrder({
        name: name.trim(),
        ref: order.orderRef
      });
      clearCart();
    } catch (err) {
      setError(err.message || "Unable to submit request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleClose() {
    setSubmittedOrder(null);
    setName("");
    setEmail("");
    setNotes("");
    setError("");
    closeCheckout();
  }

  return (
    <div
      className="modal open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-card">
        {submittedOrder ? (
          <>
            <h3 id="modal-title">Request Received</h3>
            <p className="modal-subtitle" style={{ marginBottom: "18px" }}>
              Thank you, <strong>{submittedOrder.name}</strong>. Your sample &amp; order inquiry{" "}
              <strong>#{submittedOrder.ref}</strong> has been saved by our server.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: "100%" }}
              onClick={handleClose}
            >
              Continue Browsing
            </button>
          </>
        ) : (
          <>
            <div className="modal-header-row">
              <h3 id="modal-title">Simple Order Request</h3>
              <button
                className="icon-close"
                type="button"
                onClick={handleClose}
                aria-label="Close"
              >
                &times;
              </button>
            </div>
            <p className="modal-subtitle">
              Confirm your contact details and we will send your invoice &amp; UK shipping timeline.
            </p>
            {error && (
              <div className="error-banner" style={{ marginBottom: "14px" }}>
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="buyer-name">Your Name / Boutique</label>
                <input
                  id="buyer-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Clara Bennett / Meadow Interiors"
                />
              </div>
              <div className="form-group">
                <label htmlFor="buyer-email">Email Address</label>
                <input
                  id="buyer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="buyer@boutique.co.uk"
                />
              </div>
              <div className="form-group">
                <label htmlFor="buyer-notes">Delivery or Custom Notes (optional)</label>
                <textarea
                  id="buyer-notes"
                  rows="2"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Sample order, custom piping colour, etc."
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: "100%" }}
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Confirm Request"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
