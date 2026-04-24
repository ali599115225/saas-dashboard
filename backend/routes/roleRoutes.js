import express from "express";
import {
  getRoles,
  createRole,
  updateRole,
  deleteRole,
} from "../controllers/roleController.js";

import { verifyToken } from "../middlewares/authMiddleware.js";
import { checkPermission } from "../middlewares/permissionMiddleware.js";

const router = express.Router();

router.get(
  "/",
  verifyToken,
  checkPermission("view_roles"),
  getRoles
);

router.post(
  "/",
  verifyToken,
  checkPermission("create_role"),
  createRole
);

router.put(
  "/:id",
  verifyToken,
  checkPermission("edit_role"),
  updateRole
);

router.delete(
  "/:id",
  verifyToken,
  checkPermission("delete_role"),
  deleteRole
);

export default router;
