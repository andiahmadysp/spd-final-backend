const express = require('express');
const { body } = require('express-validator');
const { getReviews, createReview } = require('../controllers/reviewsController');
const { protect } = require('../middleware/auth');

const router = express.Router({ mergeParams: true });

router.get('/', getReviews);

router.post(
  '/',
  protect,
  [
    body('stars').isInt({ min: 1, max: 5 }).withMessage('Stars must be between 1 and 5'),
    body('text').trim().notEmpty().withMessage('Review text is required'),
  ],
  createReview
);

module.exports = router;
