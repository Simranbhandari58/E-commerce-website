import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatGBP } from "../utils/format";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const defaultSize = product.sizes[1] || product.sizes[0];
  const startingSize = product.sizes[0];

  return (
    <article className="product-card">
      <Link className="product-thumb-link" to={`/products/${product.id}`}>
        <img
          className="product-thumb"
          src={product.image}
          alt={`${product.name} cushion cover`}
          loading="lazy"
        />
        <span className="design-tag">Design {product.designNumber}</span>
      </Link>

      <div className="product-body">
        <div className="product-meta">{product.category}</div>
        <h3 className="product-title">
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="product-desc">{product.shortDesc}</p>

        <div className="product-footer">
          <div className="price-block">
            <span className="price">{formatGBP(defaultSize.price)}</span>
            <span className="price-note">
              {defaultSize.label} &middot; From {formatGBP(startingSize.price)}
            </span>
          </div>
          <div className="card-actions">
            <Link className="btn btn-outline btn-sm" to={`/products/${product.id}`}>
              View
            </Link>
            <button
              className="btn btn-primary btn-sm"
              type="button"
              onClick={() => addItem(product, 1, 1)}
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
