import express from "express";
import { sendTestEmail, getEmailLogs } from "../controllers/emailController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/test", verifyToken, sendTestEmail);
router.get("/logs", verifyToken, getEmailLogs);

export default router;
