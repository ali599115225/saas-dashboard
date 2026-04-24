import express from "express";
import { getActivityTimeline } from "../controllers/activityController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, getActivityTimeline);

export default router;
