const Destination = require('../models/Destination');
const Review = require('../models/Review');

const getStats = async (req, res) => {
  const [totalDestinations, totalReviews] = await Promise.all([
    Destination.countDocuments(),
    Review.countDocuments(),
  ]);
  res.json({ totalDestinations, totalReviews });
};

module.exports = { getStats };
