const crypto = require("crypto");
const jwt = require("jsonwebtoken");

// Without JWT_SECRET in .env, logins stop working when the server restarts.
const SECRET = process.env.JWT_SECRET || crypto.randomBytes(32).toString("hex");

const signToken = (user) =>
  jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: "8h" });

const requireRole = (role) => (req, res, next) => {
  const token = (req.headers.authorization || "").replace(/^Bearer /, "");
  try {
    const user = jwt.verify(token, SECRET);
    if (user.role !== role)
      return res.status(403).json({ success: false, message: "Not allowed for this account" });
    req.user = user;
    next();
  } catch {
    res.status(401).json({ success: false, message: "Please log in again" });
  }
};

module.exports = { signToken, requireAdmin: requireRole("admin"), requireUser: requireRole("user") };
