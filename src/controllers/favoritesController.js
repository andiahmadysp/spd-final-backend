const Favorite = require('../models/Favorite');
const Destination = require('../models/Destination');

const getFavorites = async (req, res) => {
  const favorites = await Favorite.find({ user: req.user._id }).populate(
    'destination',
    'name category city rating reviews priceLabel price region images'
  );

  const destinations = favorites
    .filter((f) => f.destination)
    .map((f) => f.destination.toJSON());
  res.json({ favorites: destinations });
};

const addFavorite = async (req, res) => {
  const destination = await Destination.findById(req.params.id);
  if (!destination) {
    return res.status(404).json({ message: 'Destination not found' });
  }

  const existing = await Favorite.findOne({ user: req.user._id, destination: req.params.id });
  if (existing) {
    return res.status(409).json({ message: 'Already in favorites' });
  }

  await Favorite.create({ user: req.user._id, destination: req.params.id });
  res.status(201).json({ message: 'Added to favorites' });
};

const removeFavorite = async (req, res) => {
  const result = await Favorite.findOneAndDelete({ user: req.user._id, destination: req.params.id });
  if (!result) {
    return res.status(404).json({ message: 'Favorite not found' });
  }
  res.json({ message: 'Removed from favorites' });
};

module.exports = { getFavorites, addFavorite, removeFavorite };
