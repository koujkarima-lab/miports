// back-end/routes/uploadRoutes.js
const express = require('express');
const upload = require('../upload');

const router = express.Router();

// رفع عدة صور
router.post('/upload-multiple', upload.array('images', 10), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ message: 'No files uploaded' });
  }

  const imageUrls = req.files.map(file => `/uploads/${file.filename}`);

  res.status(200).json({
    message: 'Images uploaded successfully',
    imageUrls
  });
});

module.exports = router;
