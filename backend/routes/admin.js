const express = require("express");
const router = express.Router();
const db = require("../db");
const path = require("path");
const fs = require("fs");
const imageUpload = require("../middleware/imageUpload");
const { signToken, requireAdmin } = require("../middleware/auth");

// Admin credentials
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";

const upload = imageUpload("uploads");
const heroUpload = imageUpload("uploads/hero");

const validProduct = ({ name, price }) =>
  Boolean(name && name.trim()) && String(price ?? "").trim() !== "" && Number(price) >= 0;

// Admin login
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD)
    return res.json({ success: true, message: "Admin logged in", token: signToken({ id: 0, role: "admin" }) });
  res.status(401).json({ success: false, message: "Invalid admin credentials" });
});

// Everything below needs an admin token
router.use(requireAdmin);

// --- Orders ---
const STATUSES = ["new", "delivered", "cancelled"];

router.get("/orders", async (req, res) => {
  try {
    const [orders] = await db.promise().query("SELECT * FROM orders ORDER BY id DESC");
    const [items] = await db.promise().query("SELECT * FROM order_items");
    res.json(orders.map((o) => ({ ...o, items: items.filter((i) => i.order_id === o.id) })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Database error" });
  }
});

router.put("/orders/:id", (req, res) => {
  const { status } = req.body || {};
  if (!STATUSES.includes(status))
    return res.status(400).json({ success: false, message: "Unknown status" });
  db.query("UPDATE orders SET status=? WHERE id=?", [status, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ success: false, message: "Database error" });
    if (!result.affectedRows) return res.status(404).json({ success: false, message: "Order not found" });
    res.json({ success: true });
  });
});

// --- Products ---
// Add product
router.post("/add-product", upload.single("img"), (req, res) => {
  const { name, category, price } = req.body;
  const img = req.file ? `/uploads/${req.file.filename}` : "";
  if (!validProduct(req.body))
    return res.status(400).json({ success: false, message: "A name and a valid price are required" });

  db.query(
    "INSERT INTO products (name, category, price, img) VALUES (?, ?, ?, ?)",
    [name, category, price, img],
    (err, result) => {
      if (err) return res.status(500).json({ success: false, message: err.message });
      res.json({ success: true, productId: result.insertId });
    }
  );
});

// Update product
router.put("/update-product/:id", upload.single("img"), (req, res) => {
  const { id } = req.params;
  const { name, category, price } = req.body;
  const img = req.file ? `/uploads/${req.file.filename}` : null; // null keeps the current image
  if (!validProduct(req.body))
    return res.status(400).json({ success: false, message: "A name and a valid price are required" });

  db.query(
    "UPDATE products SET name=?, category=?, price=?, img=COALESCE(?, img) WHERE id=?",
    [name, category, price, img, id],
    (err) => {
      if (err) return res.status(500).json({ success: false, message: err.message });
      res.json({ success: true });
    }
  );
});

// Delete product
router.delete("/delete-product/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM products WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ success: false, message: err.message });
    res.json({ success: true });
  });
});

// --- Hero ---
// Get latest hero
router.get("/hero", (req, res) => {
  db.query("SELECT * FROM hero ORDER BY id DESC LIMIT 1", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results[0] || null);
  });
});

// Add hero
router.post("/add-hero", heroUpload.single("img"), (req, res) => {
  console.log("Add hero route hit");
  console.log("req.file:", req.file);
  if (!req.file) {
    console.log("No file uploaded");
    return res.status(400).json({ error: "Image is required" });
  }
  const img = `/uploads/hero/${req.file.filename}`;
  console.log("Inserting img path:", img);

  db.query("INSERT INTO hero (img) VALUES (?)", [img], (err, result) => {
    if (err) {
      console.log("DB insert error:", err);
      return res.status(500).json({ error: err.message });
    }
    console.log("Hero inserted, id:", result.insertId);
    res.json({ success: true, id: result.insertId, img });
  });
});

// Update hero
router.put("/update-hero/:id", heroUpload.single("img"), (req, res) => {
  const { id } = req.params;
  if (!req.file) return res.status(400).json({ error: "Image is required" });
  const img = `/uploads/hero/${req.file.filename}`;

  db.query("UPDATE hero SET img=? WHERE id=?", [img, id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, img });
  });
});

// Delete hero
router.delete("/delete-hero/:id", (req, res) => {
  const { id } = req.params;

  // First get image path to delete the file
  db.query("SELECT img FROM hero WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: "Not found" });

    const imgPath = path.join(__dirname, "..", results[0].img.replace(/^\/+/, ''));
    if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath); // delete file

    // Delete from database
    db.query("DELETE FROM hero WHERE id = ?", [id], (err2) => {
      if (err2) return res.status(500).json({ error: err2.message });
      res.json({ success: true });
    });
  });
});

module.exports = router;
