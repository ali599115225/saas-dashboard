import express from "express";
import {
  getAllPermissions,
  getRolePermissions,
  updateRolePermissions,
} from "../controllers/permissionController.js";

import { verifyToken } from "../middlewares/authMiddleware.js";
import { checkPermission } from "../middlewares/permissionMiddleware.js";

const router = express.Router();

router.get(
  "/",
  verifyToken,
  checkPermission("manage_permissions"),
  getAllPermissions
);

router.get(
  "/role/:roleId",
  verifyToken,
  checkPermission("manage_permissions"),
  getRolePermissions
);

router.post(
  "/role/:roleId",
  verifyToken,
  checkPermission("manage_permissions"),
  updateRolePermissions
);

export default router;
