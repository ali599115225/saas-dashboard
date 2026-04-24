import express from "express";
import { getErrors } from "../controllers/errorController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { checkPermission } from "../middlewares/permissionMiddleware.js";

const router = express.Router();

router.get(
  "/",
  verifyToken,
  checkPermission("errors.view"),
  getErrors
);

export default router;
