// backend/upload/uploadController.js
import fs from "fs";
import path from "path";

// ===============================
// رفع ملف واحد
// ===============================
export const uploadHandler = async (req, res) => {
  try {
    if (!req.file) {
      return res.json({
        success: false,
        message: "No file uploaded",
      });
    }

    const fileUrl = `${process.env.BASE_URL}/upload/storage/${req.file.filename}`;

    res.json({
      success: true,
      file: {
        name: req.file.filename,
        url: fileUrl,
        size: req.file.size,
        mimetype: req.file.mimetype,
      },
    });
  } catch (error) {
    console.error("uploadHandler error:", error);
    res.status(500).json({ success: false });
  }
};

// ===============================
// رفع ملفات متعددة
// ===============================
export const uploadMultipleHandler = async (req, res) => {
  try {
    const files = req.files.map((f) => ({
      name: f.filename,
      url: `${process.env.BASE_URL}/upload/storage/${f.filename}`,
      size: f.size,
      mimetype: f.mimetype,
    }));

    res.json({ success: true, files });
  } catch (error) {
    console.error("uploadMultipleHandler error:", error);
    res.status(500).json({ success: false });
  }
};

// ===============================
// حذف ملف
// ===============================
export const deleteFile = async (req, res) => {
  try {
    const { filename, folder } = req.body;

    if (!filename || !folder) {
      return res.json({
        success: false,
        message: "Missing filename or folder",
      });
    }

    const filePath = path.join("upload/storage", folder, filename);

    if (!fs.existsSync(filePath)) {
      return res.json({
        success: false,
        message: "File not found",
      });
    }

    fs.unlinkSync(filePath);

    res.json({
      success: true,
      message: "File deleted successfully",
    });
  } catch (error) {
    console.error("deleteFile error:", error);
    res.status(500).json({ success: false });
  }
};
