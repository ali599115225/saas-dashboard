import express from "express";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { checkPermission } from "../middlewares/permissionMiddleware.js";
import {
  createOrder,
  updateOrder,
} from "../controllers/orderController.js";

const router = express.Router();

router.post(
  "/",
  verifyToken,
  checkPermission("orders:create"),
  createOrder
);

router.put(
  "/:id",
  verifyToken,
  checkPermission("orders:update"),
  updateOrder
);

export default router;
