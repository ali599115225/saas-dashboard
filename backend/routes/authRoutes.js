import express from "express";
import {
  login,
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

// Public
router.post("/login", login);
router.post("/refresh", refresh);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.post("/verify-email", verifyEmail); // يستقبل token من الفرونت

// Protected
router.get("/me", auth, me);
router.post("/logout", auth, logout);
router.post("/logout-all", auth, logoutAll);
router.post("/send-verification-email", auth, sendVerificationEmail);

export default router;
