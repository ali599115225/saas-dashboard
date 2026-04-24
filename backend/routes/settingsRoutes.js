import express from "express";
import {
  updateProfile,
  updatePassword,
  updatePreferences,
  updateIntegrations,
  getMySecurityLogs
} from "../controllers/settingsController.js";

import { verifyToken } from "../middlewares/authMiddleware.js";
import { checkPermission } from "../middlewares/permissionMiddleware.js";

const router = express.Router();

// Update Profile
router.put(
  "/profile",
  verifyToken,
  checkPermission("settings.update"),
  updateProfile
);

// Update Password
router.put(
  "/password",
  verifyToken,
  checkPermission("settings.update"),
  updatePassword
);

// Update Preferences
router.put(
  "/preferences",
  verifyToken,
  checkPermission("settings.update"),
  updatePreferences
);

// Update Integrations
router.put(
  "/integrations",
  verifyToken,
  checkPermission("settings.update"),
  updateIntegrations
);

// Get My Security Logs
router.get(
  "/security-logs",
  verifyToken,
  checkPermission("settings.view"),
  getMySecurityLogs
);

export default router;
