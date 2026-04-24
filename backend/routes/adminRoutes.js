// backend/routes/adminRoutes.js

import express from "express";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const router = express.Router();

// بيانات لوحة التحكم
router.get("/stats", auth, admin, (req, res) => {
  res.json({
    users: 128,
    activeUsers: 87,
    sales: 4520,
    orders: 312,
    messages: 54,
    systemStatus: "online",
  });
});

// قائمة المستخدمين مع Pagination + Filters + Sorting
router.get("/users", auth, admin, (req, res) => {
  const { page = 1, limit = 5, role, sort } = req.query;

  let users = [
    { id: 1, name: "Ali", email: "ali@example.com", role: "admin" },
    { id: 2, name: "Sara", email: "sara@example.com", role: "user" },
    { id: 3, name: "Omar", email: "omar@example.com", role: "user" },
    { id: 4, name: "Lama", email: "lama@example.com", role: "user" },
    { id: 5, name: "Nora", email: "nora@example.com", role: "user" },
    { id: 6, name: "Hassan", email: "hassan@example.com", role: "user" },
    { id: 7, name: "Mona", email: "mona@example.com", role: "admin" },
  ];

  // فلترة حسب الدور
  if (role) {
    users = users.filter((u) => u.role === role);
  }

  // الفرز
  if (sort === "name_asc") users.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "name_desc") users.sort((a, b) => b.name.localeCompare(a.name));

  // Pagination
  const start = (page - 1) * limit;
  const paginated = users.slice(start, start + Number(limit));

  res.json({
    total: users.length,
    page: Number(page),
    limit: Number(limit),
    data: paginated,
  });
});

// حذف مستخدم
router.delete("/users/:id", auth, admin, (req, res) => {
  const { id } = req.params;
  res.json({ message: `تم حذف المستخدم رقم ${id}` });
});

// تعديل مستخدم
router.put("/users/:id", auth, admin, (req, res) => {
  const { id } = req.params;
  const { name, email, role } = req.body;

  res.json({
    message: "تم تحديث بيانات المستخدم",
    user: { id, name, email, role },
  });
});

export default router;
