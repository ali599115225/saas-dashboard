import express from "express";
import {
  createSubscription,
  getSubscriptions
} from "../controllers/subscriptionController.js";

import { authMiddleware } from "../middleware/authMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, roleMiddleware(["admin"]), createSubscription);
router.get("/", getSubscriptions);

export default router;
