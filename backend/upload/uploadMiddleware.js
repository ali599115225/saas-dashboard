// backend/upload/uploadMiddleware.js
import multer from "multer";
import path from "path";
import fs from "fs";
import sharp from "sharp";

// إنشاء المجلد إذا لم يكن موجودًا
function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

// الأنواع المسموحة
const allowed = ["image/png", "image/jpeg", "image/jpg", "application/pdf"];

const fileFilter = (req, file, cb) => {
  if (!allowed.includes(file.mimetype)) {
    return cb(new Error("File type not allowed"), false);
  }
  cb(null, true);
};

// رفع ملف واحد + ضغط الصور
export const uploadFile = (folder) => {
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      const dir = `upload/storage/${folder}`;
      ensureDir(dir);
      cb(null, dir);
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);
      const name = Date.now() + "-" + Math.round(Math.random() * 1e9) + ext;
      cb(null, name);
    },
  });

  const uploader = multer({ storage, fileFilter }).single("file");

  return async (req, res, next) => {
    uploader(req, res, async (err) => {
      if (err) return res.status(400).json({ success: false, message: err.message });

      // لو ما فيه ملف
      if (!req.file) return next();

      // ضغط الصور فقط
      if (req.file.mimetype.startsWith("image/")) {
        const compressedPath = req.file.path.replace(/(\.\w+)$/, "_compressed.jpg");

        await sharp(req.file.path)
          .resize(1200) // عرض أقصى
          .jpeg({ quality: 80 })
          .toFile(compressedPath);

        fs.unlinkSync(req.file.path); // حذف الأصل
        req.file.path = compressedPath;
        req.file.filename = path.basename(compressedPath);
      }

      next();
    });
  };
};

// رفع ملفات متعددة
export const uploadMultiple = (folder) => {
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      const dir = `upload/storage/${folder}`;
      ensureDir(dir);
      cb(null, dir);
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);
      const name = Date.now() + "-" + Math.round(Math.random() * 1e9) + ext;
      cb(null, name);
    },
  });

  return multer({ storage, fileFilter }).array("files", 10);
};
