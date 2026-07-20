const mongoose = require('mongoose');

const galleryImageSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, default: '' },
    category: {
      type: String,
      enum: [
        'Product Photography',
        'Factory',
        'Warehouse',
        'Events & Trade Shows',
        'Factory Gallery',
        'Our Story',
        'Manufacturing Facility',
      ],
      required: true,
    },
    image: { url: { type: String, required: true }, publicId: { type: String, required: true } },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

galleryImageSchema.index({ category: 1, order: 1 });

module.exports = mongoose.model('GalleryImage', galleryImageSchema);
