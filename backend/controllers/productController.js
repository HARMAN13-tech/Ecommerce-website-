const pool = require("../config/db");

async function getAllProducts(req, res) {
  try {
    const { category, search } = req.query;
    let query = "SELECT p.*, c.name AS category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE 1=1";
    const params = [];

    if (category) {
      query += " AND c.name = ?";
      params.push(category);
    }
    if (search) {
      query += " AND p.name LIKE ?";
      params.push(`%${search}%`);
    }

    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

async function getProductById(req, res) {
  try {
    const [rows] = await pool.query(
      "SELECT p.*, c.name AS category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.id = ?",
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ message: "Product not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

async function createProduct(req, res) {
  try {
    const { name, description, price, stock, image_url, category_id } = req.body;
    if (!name || !price) {
      return res.status(400).json({ message: "Name and price are required" });
    }
    const [result] = await pool.query(
      "INSERT INTO products (name, description, price, stock, image_url, category_id) VALUES (?, ?, ?, ?, ?, ?)",
      [name, description || "", price, stock || 0, image_url || "", category_id || null]
    );
    res.status(201).json({ id: result.insertId, name, description, price, stock, image_url, category_id });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

async function updateProduct(req, res) {
  try {
    const { name, description, price, stock, image_url, category_id } = req.body;
    await pool.query(
      "UPDATE products SET name=?, description=?, price=?, stock=?, image_url=?, category_id=? WHERE id=?",
      [name, description, price, stock, image_url, category_id, req.params.id]
    );
    res.json({ message: "Product updated" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

async function deleteProduct(req, res) {
  try {
    await pool.query("DELETE FROM products WHERE id = ?", [req.params.id]);
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct };
