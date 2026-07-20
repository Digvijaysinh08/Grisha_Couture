const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, default: '' },
    category: {
      type: String,
      enum: ['products', 'warehouse', 'factory', 'events', 'factory-gallery'],
      required: true,
    },
    mediaType: { type: String, enum: ['image', 'video'], default: 'image' },
    image: { url: String, publicId: String },
    video: { url: String, publicId: String },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

gallerySchema.index({ category: 1, order: 1 });

module.exports = mongoose.model('Gallery', gallerySchema);
