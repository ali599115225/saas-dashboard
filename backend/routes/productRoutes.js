import express from "express";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { checkPermission } from "../middlewares/permissionMiddleware.js";
import {
  createProduct,
  updateProduct,
} from "../controllers/productController.js";

const router = express.Router();

router.post(
  "/",
  verifyToken,
  checkPermission("products:create"),
  createProduct
);

router.put(
  "/:id",
  verifyToken,
  checkPermission("products:update"),
  updateProduct
);

export default router;
