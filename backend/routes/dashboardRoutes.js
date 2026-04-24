import express from "express";
import { getDashboardStats } from "../controllers/dashboardController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { checkPermission } from "../middlewares/permissionMiddleware.js";

const router = express.Router();

router.get(
  "/",
  verifyToken,
  checkPermission("view_dashboard"),
  getDashboardStats
);

export default router;
