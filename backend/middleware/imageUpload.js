const multer = require("multer");
const path = require("path");

const ALLOWED = [".jpg", ".jpeg", ".png", ".gif", ".webp", ".avif"];

// Image-only upload into backend/<folder>
module.exports = (folder) =>
  multer({
    storage: multer.diskStorage({
      destination: path.join(__dirname, "..", folder),
      filename: (req, file, cb) =>
        cb(null, Date.now() + path.extname(file.originalname).toLowerCase()),
    }),
    limits: { fileSize: 10 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      if (ALLOWED.includes(ext) && file.mimetype.startsWith("image/")) return cb(null, true);
      const err = new Error("Only image files are allowed");
      err.status = 400;
      cb(err);
    },
  });
