const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    region: { type: String, required: true },
    city: { type: String, required: true },
    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
    price: { type: Number, default: 0 },
    priceLabel: { type: String, default: 'Gratis' },
    images: { type: [String], default: [] },
    address: String,
    hours: String,
    days: String,
    phone: String,
    website: String,
    lat: Number,
    lng: Number,
    savedCount: String,
    bestTime: String,
    duration: String,
    ratingBreakdown: { type: [Number], default: [0, 0, 0, 0, 0] },
    about: [String],
    tips: [String],
    howToGet: String,
    related: [
      {
        destinationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination' },
        name: String,
        rating: Number,
        reviews: Number,
        city: String,
      },
    ],
    videoUrl: { type: String, default: null },
    isPopular: { type: Boolean, default: false },
    isLanding: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

destinationSchema.virtual('thumbnail').get(function () {
  return this.images.length > 0 ? this.images[0] : null;
});

destinationSchema.virtual('reviewCount').get(function () {
  return this.reviews;
});

destinationSchema.index({ category: 1 });
destinationSchema.index({ region: 1 });
destinationSchema.index({ name: 'text', city: 'text' });

module.exports = mongoose.model('Destination', destinationSchema);
