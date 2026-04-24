import express from "express";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { checkRole } from "../middlewares/roleMiddleware.js";
import { checkPermission } from "../middlewares/permissionMiddleware.js";

const router = express.Router();

// اختبار التوكن فقط
router.get("/token", verifyToken, (req, res) => {
  res.json({ message: "Token OK", user: req.user });
});

// اختبار الدور
router.get("/admin-only", verifyToken, checkRole("Admin"), (req, res) => {
  res.json({ message: "Role OK - Admin only" });
});

// اختبار الصلاحية
router.get("/manage-users", verifyToken, checkPermission("manage_users"), (req, res) => {
  res.json({ message: "Permission OK - manage_users" });
});

export default router;
