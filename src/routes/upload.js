const express = require('express');
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth');
const {
  uploadDestinationImages,
  deleteDestinationImage,
  uploadArticleThumbnail,
} = require('../controllers/uploadController');

const router = express.Router();

router.post(
  '/destinations/:id/images',
  protect,
  (req, res, next) => { req.uploadFolder = 'destinations'; next(); },
  upload.array('images', 10),
  uploadDestinationImages
);

router.delete('/destinations/:id/images', protect, deleteDestinationImage);

router.post(
  '/articles/:id/thumbnail',
  protect,
  (req, res, next) => { req.uploadFolder = 'articles'; next(); },
  upload.single('thumbnail'),
  uploadArticleThumbnail
);

module.exports = router;
