const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    stars: { type: Number, required: true, min: 1, max: 5 },
    text: { type: String, required: true, trim: true },
    name: { type: String, required: true },
    initials: { type: String, required: true },
  },
  { timestamps: true }
);

reviewSchema.index({ destination: 1, createdAt: -1 });
reviewSchema.index({ destination: 1, user: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);
