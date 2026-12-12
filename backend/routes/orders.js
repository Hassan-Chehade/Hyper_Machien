const express = require("express");
const router = express.Router();
const db = require("../db");
const { requireUser } = require("../middleware/auth");

const FIELDS = { name: 100, phone: 30, address: 255, city: 100 };

const validate = ({ items, ...body }) => {
  for (const [field, max] of Object.entries(FIELDS)) {
    const value = body[field];
    if (typeof value !== "string" || !value.trim() || value.trim().length > max)
      return `Please fill in your ${field}`;
  }
  if (!/^\+?[\d\s()-]{6,}$/.test(body.phone.trim())) return "Please enter a valid phone number";
  if (body.notes && (typeof body.notes !== "string" || body.notes.length > 500))
    return "Notes are too long";
  const okItem = (i) =>
    i && Number.isInteger(i.id) && Number.isInteger(i.quantity) && i.quantity >= 1 && i.quantity <= 100;
  if (!Array.isArray(items) || !items.length || items.length > 50 || !items.every(okItem))
    return "Your cart is empty or has an invalid quantity";
  return null;
};

// Place an order (cash on delivery)
router.post("/", requireUser, async (req, res) => {
  const body = req.body || {};
  const problem = validate(body);
  if (problem) return res.status(400).json({ success: false, message: problem });

  let conn;
  try {
    conn = await db.promise().getConnection();
    // Prices come from the database, never from the browser
    const [products] = await conn.query("SELECT id, name, price FROM products WHERE id IN (?)", [
      body.items.map((i) => i.id),
    ]);
    const lines = body.items.map((i) => ({ ...products.find((p) => p.id === i.id), quantity: i.quantity }));
    if (lines.some((l) => !l.id))
      return res.status(400).json({
        success: false,
        message: "A product in your cart is no longer available. Please remove it and try again.",
      });
    const total = lines.reduce((sum, l) => sum + Math.round(Number(l.price) * 100) * l.quantity, 0) / 100;

    await conn.beginTransaction();
    const [order] = await conn.query(
      "INSERT INTO orders (user_id, name, phone, address, city, notes, total) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [req.user.id, body.name.trim(), body.phone.trim(), body.address.trim(), body.city.trim(), body.notes || "", total]
    );
    await conn.query("INSERT INTO order_items (order_id, product_id, name, price, quantity) VALUES ?", [
      lines.map((l) => [order.insertId, l.id, l.name, l.price, l.quantity]),
    ]);
    await conn.commit();
    res.status(201).json({ success: true, orderId: order.insertId, total });
  } catch (err) {
    if (conn) await conn.rollback().catch(() => {});
    console.error("ORDER ERROR:", err);
    res.status(500).json({ success: false, message: "Could not place the order" });
  } finally {
    if (conn) conn.release();
  }
});

module.exports = router;
