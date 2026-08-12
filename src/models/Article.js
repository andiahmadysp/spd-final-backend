const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    author: { type: String, required: true },
    date: { type: String },
    content: { type: String },
    thumbnail: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Article', articleSchema);
