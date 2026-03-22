const express = require('express');
const multer = require('multer');
const path = require('path');
const { handleSingleUpload } = require('../controllers/uploadController');
const { protect, requireAdmin } = require('../middleware/auth');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const safeName = file.originalname.replace(/\s+/g, '-');
    cb(null, `${uniqueSuffix}-${safeName}`);
  },
});

const upload = multer({ storage });

router.post('/single', protect, requireAdmin, upload.single('file'), handleSingleUpload);

module.exports = router;
