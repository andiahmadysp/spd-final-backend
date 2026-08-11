const path = require('path');
const Destination = require('../models/Destination');
const Article = require('../models/Article');

const uploadDestinationImages = async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ message: 'No files uploaded' });
  }

  const urls = req.files.map(
    (f) => `${req.protocol}://${req.get('host')}/uploads/destinations/${f.filename}`
  );

  const destination = await Destination.findByIdAndUpdate(
    req.params.id,
    { $push: { images: { $each: urls } } },
    { new: true }
  );

  if (!destination) {
    return res.status(404).json({ message: 'Destination not found' });
  }

  res.json({ urls, images: destination.images });
};

const deleteDestinationImage = async (req, res) => {
  const { url } = req.body;
  const destination = await Destination.findByIdAndUpdate(
    req.params.id,
    { $pull: { images: url } },
    { new: true }
  );

  if (!destination) {
    return res.status(404).json({ message: 'Destination not found' });
  }

  res.json({ images: destination.images });
};

const uploadArticleThumbnail = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  const url = `${req.protocol}://${req.get('host')}/uploads/articles/${req.file.filename}`;

  const article = await Article.findByIdAndUpdate(
    req.params.id,
    { thumbnail: url },
    { new: true }
  );

  if (!article) {
    return res.status(404).json({ message: 'Article not found' });
  }

  res.json({ url, article });
};

module.exports = { uploadDestinationImages, deleteDestinationImage, uploadArticleThumbnail };
