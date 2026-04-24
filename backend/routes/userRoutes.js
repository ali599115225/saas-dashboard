import express from "express";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

import { verifyToken } from "../middlewares/authMiddleware.js";
import { checkPermission } from "../middlewares/permissionMiddleware.js";

const router = express.Router();

router.get(
  "/",
  verifyToken,
  checkPermission("view_users"),
  getUsers
);

router.post(
  "/",
  verifyToken,
  checkPermission("create_user"),
  createUser
);

router.put(
  "/:id",
  verifyToken,
  checkPermission("edit_user"),
  updateUser
);

router.delete(
  "/:id",
  verifyToken,
  checkPermission("delete_user"),
  deleteUser
);

export default router;
