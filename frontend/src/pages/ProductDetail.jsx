import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  async function addToCart() {
    if (!user) {
      navigate("/login");
      return;
    }
    await api.post("/cart", { product_id: product.id, quantity: 1 });
    alert("Added to cart");
  }

  if (!product) return <p className="page">Loading...</p>;

  return (
    <div className="page product-detail">
      <div className="product-image-placeholder large">{product.name.charAt(0)}</div>
      <div>
        <h2>{product.name}</h2>
        <p className="category">{product.category_name}</p>
        <p>{product.description}</p>
        <p className="price">₹{product.price}</p>
        <p>Stock: {product.stock}</p>
        <button onClick={addToCart} disabled={product.stock === 0}>
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
