import express from "express";
import {
  getNotifications,
  markAsRead,
  markAllAsRead,
} from "../controllers/notificationController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, getNotifications);
router.post("/read/:id", verifyToken, markAsRead);
router.post("/read-all", verifyToken, markAllAsRead);

export default router;
