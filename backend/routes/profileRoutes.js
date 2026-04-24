import express from "express";
import {
  getProfile,
  updateProfile,
  changePassword,
  updateAvatar,
  toggleTwoFactor,
  getUserActivity,
} from "../controllers/profileController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, getProfile);
router.post("/", verifyToken, updateProfile);
router.post("/password", verifyToken, changePassword);
router.post("/avatar", verifyToken, updateAvatar);
router.post("/2fa", verifyToken, toggleTwoFactor);
router.get("/activity", verifyToken, getUserActivity);

export default router;
