// back-end/routes/uploadRoutes.js
const express = require('express');
const upload = require('../upload'); // استدعاء upload.js

const router = express.Router();

// رفع صورة واحدة
router.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

  const imageUrl = `/uploads/${req.file.filename}`;
  res.status(200).json({ message: 'Image uploaded successfully', imageUrl });
});

module.exports = router;
