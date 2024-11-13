const express = require('express');
const multer = require('multer');
const templateController = require('../controllers/templateController');

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

const uploadFiles = upload.fields([
  { name: 'html', maxCount: 1 },
  { name: 'css', maxCount: 1 },
  { name: 'javascript', maxCount: 1 },
  { name: 'assets', maxCount: 1 },
  { name: 'asset_files', maxCount: 50 }
]);

router.post('/publish-template', uploadFiles, templateController.publishTemplate);

module.exports = router; 