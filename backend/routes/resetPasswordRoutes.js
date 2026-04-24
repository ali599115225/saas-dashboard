import express from "express";
import {
  requestResetCode,
  verifyResetCode,
  setNewPassword,
} from "../controllers/resetPasswordController.js";

const router = express.Router();

router.post("/request", requestResetCode);
router.post("/verify", verifyResetCode);
router.post("/reset", setNewPassword);

export default router;
