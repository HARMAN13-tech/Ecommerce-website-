import { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    api.get("/orders").then((res) => setOrders(res.data));
  }, [user]);

  if (!user) return <p className="page">Please log in to view your orders.</p>;

  return (
    <div className="page">
      <h2>Your Orders</h2>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="order-card">
            <p>Order #{order.id} — Status: {order.status}</p>
            <p>Total: ₹{order.total}</p>
            <ul>
              {order.items.map((item, idx) => (
                <li key={idx}>{item.name} x {item.quantity} — ₹{item.price}</li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}
