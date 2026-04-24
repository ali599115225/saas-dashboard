// backend/middleware/admin.js

export default function admin(req, res, next) {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "غير مسموح — Admin فقط" });
  }
  next();
}
