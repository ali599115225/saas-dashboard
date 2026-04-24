import express from "express";
import {
  uploadHandler,
  uploadMultipleHandler,
  deleteFile
} from "./uploadController.js";

import { uploadFile, uploadMultiple } from "./uploadMiddleware.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

// رفع صورة عامة
router.post("/image", verifyToken, uploadFile("images"), uploadHandler);

// رفع ملف
router.post("/file", verifyToken, uploadFile("files"), uploadHandler);

// رفع Avatar
router.post("/avatar", verifyToken, uploadFile("avatars"), uploadHandler);

// رفع متعدد
router.post("/multi", verifyToken, uploadMultiple("files"), uploadMultipleHandler);

// حذف ملف
router.post("/delete", verifyToken, deleteFile);

export default router;
