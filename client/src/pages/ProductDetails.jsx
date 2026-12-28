import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api";
import Stars from "../components/Stars";
import { formatPrice, discountPercent, gradientFor } from "../utils/helpers";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) =>
        setError(err.response?.status === 404 ? "Product not found" : "Could not load product")
      )
      .finally(() => setLoading(false));
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <div className="empty">Loading...</div>;
  if (error)
    return (
      <div className="empty">
        <h3>{error}</h3>
        <Link to="/" className="btn-primary">Back to store</Link>
      </div>
    );

  const off = discountPercent(product.price, product.mrp);
  const inStock = product.stock > 0;

  return (
    <div className="details-wrap">
      <Link to="/" className="back-link">← Back to products</Link>

      <div className="details">
        <div className="details-img" style={{ background: gradientFor(product.category) }}>
          {product.image ? <img src={product.image} alt={product.name} /> : <span>{product.emoji}</span>}
        </div>

        <div className="details-info">
          <p className="card-brand">{product.brand} • {product.category}</p>
          <h1>{product.name}</h1>
          <Stars rating={product.rating} count={product.numReviews} />

          <div className="price-row big">
            <span className="price">{formatPrice(product.price)}</span>
            {off > 0 && (
              <>
                <span className="mrp">{formatPrice(product.mrp)}</span>
                <span className="off">{off}% off</span>
              </>
            )}
          </div>

          <p className="desc">{product.description}</p>

          <p className={inStock ? "stock in" : "stock out"}>
            {inStock
              ? product.stock <= 10
                ? `Only ${product.stock} left in stock!`
                : "✔ In stock"
              : "✖ Out of stock"}
          </p>

          <div className="qty-row">
            <div className="qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(Math.min(product.stock || 1, qty + 1))}>+</button>
            </div>
            <button
              className="btn-primary"
              disabled={!inStock}
              onClick={() => setNote("Cart feature arrives in the next stage 🚀")}
            >
              🛒 Add to Cart
            </button>
          </div>
          {note && <p className="note">{note}</p>}

          <ul className="highlights">
            <li>🚚 Free delivery on orders above ₹999</li>
            <li>↩️ 7 day easy returns</li>
            <li>🔒 Secure payments</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
