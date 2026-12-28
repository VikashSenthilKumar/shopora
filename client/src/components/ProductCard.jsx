import { Link } from "react-router-dom";
import Stars from "./Stars";
import { formatPrice, discountPercent, gradientFor } from "../utils/helpers";

export default function ProductCard({ product }) {
  const off = discountPercent(product.price, product.mrp);

  return (
    <Link to={`/product/${product._id}`} className="card">
      <div className="card-img" style={{ background: gradientFor(product.category) }}>
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <span className="card-emoji">{product.emoji}</span>
        )}
        {off > 0 && <span className="badge">{off}% OFF</span>}
        {product.stock === 0 && <span className="badge badge-out">Out of stock</span>}
      </div>
      <div className="card-body">
        <p className="card-brand">{product.brand}</p>
        <h3 className="card-title">{product.name}</h3>
        <Stars rating={product.rating} count={product.numReviews} />
        <div className="price-row">
          <span className="price">{formatPrice(product.price)}</span>
          {off > 0 && <span className="mrp">{formatPrice(product.mrp)}</span>}
        </div>
      </div>
    </Link>
  );
}
