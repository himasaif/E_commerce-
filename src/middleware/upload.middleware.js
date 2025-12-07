import multer from "multer";
import { AppError } from "../utils/appError.js";

// نستخدم التخزين في الذاكرة (buffer)
const storage = multer.memoryStorage();

// الفلاتر لقبول الصور فقط
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) {
    cb(null, true);
  } else {
    cb(new AppError("Only image files are allowed", 400), false);
  }
};

export const upload = multer({
  storage,
  fileFilter,
});
