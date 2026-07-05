const pool = require("../config/db");

async function getCart(req, res) {
  try {
    const [rows] = await pool.query(
      `SELECT ci.id, ci.quantity, p.id AS product_id, p.name, p.price, p.image_url
       FROM cart_items ci
       JOIN products p ON ci.product_id = p.id
       WHERE ci.user_id = ?`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

async function addToCart(req, res) {
  try {
    const { product_id, quantity } = req.body;
    if (!product_id) return res.status(400).json({ message: "product_id is required" });

    await pool.query(
      `INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)`,
      [req.user.id, product_id, quantity || 1]
    );
    res.status(201).json({ message: "Item added to cart" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

async function removeFromCart(req, res) {
  try {
    await pool.query("DELETE FROM cart_items WHERE user_id = ? AND product_id = ?", [
      req.user.id,
      req.params.productId,
    ]);
    res.json({ message: "Item removed from cart" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

module.exports = { getCart, addToCart, removeFromCart };
