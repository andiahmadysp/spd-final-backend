const Destination = require('../models/Destination');

const getCategories = async (req, res) => {
  const counts = await Destination.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
  ]);

  const categories = counts.map((c) => ({
    id: c._id.toLowerCase(),
    name: c._id,
    count: c.count,
  }));

  res.json({ categories });
};

module.exports = { getCategories };
