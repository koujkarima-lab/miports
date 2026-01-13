// back-end/upload.js
const multer = require('multer');

// إعداد مكان حفظ الملفات
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads/'); // مجلد لحفظ الصور
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '--' + file.originalname);
  }
});

// فحص نوع الملف
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed!'), false);
  }
};

// إعداد Multer
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 1024 * 1024 * 5 } // الحد الأقصى 5MB
});

module.exports = upload;
