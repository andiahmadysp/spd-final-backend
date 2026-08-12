const Article = require('../models/Article');

const getAllArticles = async (req, res) => {
  const { category, limit = 10 } = req.query;
  const filter = {};
  if (category) filter.category = { $regex: new RegExp(category, 'i') };

  const articles = await Article.find(filter).limit(Number(limit)).sort({ createdAt: -1 });
  res.json({ articles });
};

const getArticleById = async (req, res) => {
  const article = await Article.findById(req.params.id);
  if (!article) {
    return res.status(404).json({ message: 'Article not found' });
  }
  res.json({ article });
};

module.exports = { getAllArticles, getArticleById };
