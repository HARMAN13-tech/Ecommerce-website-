import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image-placeholder">{product.name.charAt(0)}</div>
      <h3>{product.name}</h3>
      <p className="price">₹{product.price}</p>
      <Link to={`/product/${product.id}`}>View Details</Link>
    </div>
  );
}
