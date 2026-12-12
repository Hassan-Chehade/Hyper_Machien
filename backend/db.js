const mysql = require("mysql2");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") }); // Load .env from backend directory

// A pool survives dropped connections and lets an order use its own transaction
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Create tables if they don't exist, in order (order_items refers to orders)
const tables = {
  users: `
    CREATE TABLE IF NOT EXISTS users (
      UserID INT AUTO_INCREMENT PRIMARY KEY,
      Username VARCHAR(255) NOT NULL UNIQUE,
      Email VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL
    )`,
  products: `
    CREATE TABLE IF NOT EXISTS products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      category VARCHAR(255),
      price DECIMAL(10, 2),
      img VARCHAR(255),
      description VARCHAR(500)
    )`,
  hero: `
    CREATE TABLE IF NOT EXISTS hero (
      id INT AUTO_INCREMENT PRIMARY KEY,
      img VARCHAR(255) NOT NULL
    )`,
  orders: `
    CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      name VARCHAR(100) NOT NULL,
      phone VARCHAR(30) NOT NULL,
      address VARCHAR(255) NOT NULL,
      city VARCHAR(100) NOT NULL,
      notes VARCHAR(500),
      total DECIMAL(10, 2) NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'new',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
  order_items: `
    CREATE TABLE IF NOT EXISTS order_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      order_id INT NOT NULL,
      product_id INT NOT NULL,
      name VARCHAR(255) NOT NULL,
      price DECIMAL(10, 2) NOT NULL,
      quantity INT NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
    )`,
};

(async () => {
  try {
    for (const sql of Object.values(tables)) await db.promise().query(sql);
    // Databases created before products had a description get the column here
    await db.promise().query("ALTER TABLE products ADD COLUMN description VARCHAR(500)").catch((err) => {
      if (err.code !== "ER_DUP_FIELDNAME") throw err;
    });
    console.log("✅ Connected to MySQL database, tables ready");
  } catch (err) {
    console.error("Database setup failed:", err);
  }
})();

module.exports = db;
