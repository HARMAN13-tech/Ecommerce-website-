import { useState } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function Admin() {
  const [form, setForm] = useState({ name: "", description: "", price: "", stock: "", category_id: "" });
  const [message, setMessage] = useState("");
  const { user } = useAuth();

  if (!user || user.role !== "admin") {
    return <p className="page">Admin access only.</p>;
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await api.post("/products", form);
      setMessage("Product added successfully!");
      setForm({ name: "", description: "", price: "", stock: "", category_id: "" });
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to add product");
    }
  }

  return (
    <div className="page">
      <h2>Admin — Add Product</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <input name="name" placeholder="Product name" value={form.name} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required />
        <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={handleChange} />
        <input name="category_id" type="number" placeholder="Category ID" value={form.category_id} onChange={handleChange} />
        {message && <p>{message}</p>}
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}
