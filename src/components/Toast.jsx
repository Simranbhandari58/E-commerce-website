import { useCart } from "../context/CartContext";

export default function Toast() {
  const { toastMessage } = useCart();

  return (
    <div
      className={`toast ${toastMessage ? "show" : ""}`}
      role="status"
      aria-live="polite"
    >
      {toastMessage}
    </div>
  );
}
