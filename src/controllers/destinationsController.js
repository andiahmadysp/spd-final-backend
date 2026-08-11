const Destination = require('../models/Destination');
const Favorite = require('../models/Favorite');

const getFavoriteSet = async (userId) => {
  if (!userId) return new Set();
  const favs = await Favorite.find({ user: userId }).select('destination');
  return new Set(favs.map((f) => f.destination.toString()));
};

const attachIsFavorite = (docs, favoriteSet) =>
  docs.map((d) => ({ ...d.toJSON(), isFavorite: favoriteSet.has(d._id.toString()) }));

const getAllDestinations = async (req, res) => {
  const { category, region, search, page = 1, limit = 20 } = req.query;
  const filter = {};

  if (category) filter.category = { $regex: new RegExp(category, 'i') };
  if (region) filter.region = { $regex: new RegExp(region, 'i') };
  if (search) filter.$text = { $search: search };

  const skip = (Number(page) - 1) * Number(limit);
  const [destinations, total, favoriteSet] = await Promise.all([
    Destination.find(filter).skip(skip).limit(Number(limit)).select('-detailReviews -about -tips -howToGet -related'),
    Destination.countDocuments(filter),
    getFavoriteSet(req.user?._id),
  ]);

  res.json({
    destinations: attachIsFavorite(destinations, favoriteSet),
    total,
    page: Number(page),
    totalPages: Math.ceil(total / Number(limit)),
  });
};

const getPopularDestinations = async (req, res) => {
  const [destinations, favoriteSet] = await Promise.all([
    Destination.find({ isPopular: true }).limit(6).select('-detailReviews -about -tips -howToGet -related'),
    getFavoriteSet(req.user?._id),
  ]);
  res.json({ destinations: attachIsFavorite(destinations, favoriteSet) });
};

const getLandingDestinations = async (req, res) => {
  const [destinations, favoriteSet] = await Promise.all([
    Destination.find({ isLanding: true }).limit(6).select('-detailReviews -about -tips -howToGet -related'),
    getFavoriteSet(req.user?._id),
  ]);
  res.json({ destinations: attachIsFavorite(destinations, favoriteSet) });
};

const getDestinationsByRegion = async (req, res) => {
  const { region } = req.params;
  const [destinations, favoriteSet] = await Promise.all([
    Destination.find({ region: { $regex: new RegExp(region, 'i') } }).select('-detailReviews -about -tips -howToGet -related'),
    getFavoriteSet(req.user?._id),
  ]);
  res.json({ destinations: attachIsFavorite(destinations, favoriteSet) });
};

const getDestinationById = async (req, res) => {
  const [destination, favoriteSet] = await Promise.all([
    Destination.findById(req.params.id),
    getFavoriteSet(req.user?._id),
  ]);
  if (!destination) {
    return res.status(404).json({ message: 'Destination not found' });
  }
  res.json({ destination: { ...destination.toJSON(), isFavorite: favoriteSet.has(destination._id.toString()) } });
};

module.exports = {
  getAllDestinations,
  getPopularDestinations,
  getLandingDestinations,
  getDestinationsByRegion,
  getDestinationById,
};
