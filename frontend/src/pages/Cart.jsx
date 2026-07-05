import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function Cart() {
  const [items, setItems] = useState([]);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    fetchCart();
  }, [user]);

  async function fetchCart() {
    const res = await api.get("/cart");
    setItems(res.data);
  }

  async function removeItem(productId) {
    await api.delete(`/cart/${productId}`);
    fetchCart();
  }

  async function checkout() {
    try {
      await api.post("/orders", {});
      alert("Order placed successfully!");
      navigate("/orders");
    } catch (err) {
      alert(err.response?.data?.message || "Checkout failed");
    }
  }

  if (!user) return <p className="page">Please log in to view your cart.</p>;

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className="page">
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <span>{item.name}</span>
              <span>Qty: {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
              <button onClick={() => removeItem(item.product_id)}>Remove</button>
            </div>
          ))}
          <h3>Total: ₹{total}</h3>
          <button onClick={checkout}>Place Order</button>
        </>
      )}
    </div>
  );
}
