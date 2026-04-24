// backend/routes/authRoutes.js

import express from "express";
import {
  login,
  register,
  me,
  refresh,
  logout,
  logoutAll,
  forgotPassword,
  resetPassword,
  sendVerificationEmail,
  verifyEmail,
} from "../controllers/authController.js";

import auth from "../middleware/auth.js";

const router = express.Router();

// =========================
// 🔓 Public Routes
// =========================

// تسجيل الدخول
router.post("/login", login);

// إنشاء حساب جديد
router.post("/register", register);

// تحديث التوكن (Refresh Token)
router.post("/refresh", refresh);

// نسيان كلمة المرور
router.post("/forgot-password", forgotPassword);

// إعادة تعيين كلمة المرور
router.post("/reset-password", resetPassword);

// التحقق من البريد الإلكتروني (يستقبل token)
router.post("/verify-email", verifyEmail);

// =========================
// 🔐 Protected Routes
// =========================

// جلب بيانات المستخدم
router.get("/me", auth, me);

// تسجيل الخروج من جلسة واحدة
router.post("/logout", auth, logout);

// تسجيل الخروج من كل الجلسات
router.post("/logout-all", auth, logoutAll);

// إرسال بريد التحقق
router.post("/send-verification-email", auth, sendVerificationEmail);

export default router;
