import express from "express";
import {
  getMySessions,
  revokeSession,
  revokeAllMySessions,
} from "../controllers/sessionController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/my", verifyToken, getMySessions);
router.post("/revoke/:id", verifyToken, revokeSession);
router.post("/revoke-all", verifyToken, revokeAllMySessions);

export default router;
