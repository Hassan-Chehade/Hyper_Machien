const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./db"); // MySQL connection

const app = express();

/* =========================
   MIDDLEWARE
========================= */
app.use(cors()); // allows all origins; adjust if needed
app.use(express.json());

// Serve uploaded files
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"), {
    setHeaders: (res) => res.setHeader("X-Content-Type-Options", "nosniff"),
  })
);

/* =========================
   ROUTES
========================= */
app.use("/api/users", require("./routes/users")); // login & register
app.use("/api/admin", require("./routes/admin"));
app.use("/api/hero", require("./routes/hero"));
app.use("/api/orders", require("./routes/orders"));

/* =========================
   PRODUCTS ROUTE
========================= */
app.get("/api/products", (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) {
      console.error("DB error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(result);
  });
});

// Upload errors come back as JSON
app.use((err, req, res, next) => {
  const status = err.status || (err.name === "MulterError" ? 400 : 500);
  if (status === 500) console.error(err);
  res.status(status).json({ success: false, message: status === 500 ? "Server error" : err.message });
});

/* =========================
   SERVER START
========================= */
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
