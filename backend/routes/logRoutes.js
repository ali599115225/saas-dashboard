import express from "express";
import { getLogs } from "../controllers/logController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { checkPermission } from "../middlewares/permissionMiddleware.js";

const router = express.Router();

router.get(
  "/",
  verifyToken,
  checkPermission("logs.view"),
  getLogs
);

export default router;
