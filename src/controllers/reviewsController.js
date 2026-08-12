const { validationResult } = require('express-validator');
const Review = require('../models/Review');
const Destination = require('../models/Destination');

const getReviews = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  const [reviews, total] = await Promise.all([
    Review.find({ destination: req.params.id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .select('-user'),
    Review.countDocuments({ destination: req.params.id }),
  ]);

  res.json({ reviews, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)) });
};

const createReview = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const destination = await Destination.findById(req.params.id);
  if (!destination) {
    return res.status(404).json({ message: 'Destination not found' });
  }

  const existing = await Review.findOne({ destination: req.params.id, user: req.user._id });
  if (existing) {
    return res.status(409).json({ message: 'Already reviewed this destination' });
  }

  const review = await Review.create({
    destination: req.params.id,
    user: req.user._id,
    stars: req.body.stars,
    text: req.body.text,
    name: req.user.name,
    initials: req.user.initials,
  });

  const allReviews = await Review.find({ destination: req.params.id });
  const reviewCount = allReviews.length;
  const avgRating = allReviews.reduce((sum, r) => sum + r.stars, 0) / reviewCount;

  const breakdown = [5, 4, 3, 2, 1].map((star) => {
    const count = allReviews.filter((r) => r.stars === star).length;
    return Math.round((count / reviewCount) * 100);
  });

  await Destination.findByIdAndUpdate(req.params.id, {
    rating: Math.round(avgRating * 10) / 10,
    reviews: reviewCount,
    ratingBreakdown: breakdown,
  });

  res.status(201).json({ review });
};

module.exports = { getReviews, createReview };
