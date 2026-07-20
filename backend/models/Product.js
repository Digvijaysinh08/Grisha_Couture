const mongoose = require('mongoose');
const slugify = require('slugify');

const imageSchema = new mongoose.Schema(
  { url: String, publicId: String },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    description: { type: String, required: true },
    shortDescription: { type: String, default: '' },
    images: { type: [imageSchema], default: [] },
    video: { url: String, publicId: String },

    // Specifications
    fabricWidth: { type: String, default: '' },
    weight: { type: String, default: '' },
    material: { type: String, default: '' },
    embroideryType: { type: String, default: '' },
    colors: { type: [String], default: [] },
    moq: { type: String, default: '' },

    price: { type: Number, default: 0 },
    priceUnit: { type: String, default: 'per meter' },

    availability: { type: String, enum: ['in-stock', 'made-to-order', 'out-of-stock'], default: 'in-stock' },
    isFeatured: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },

    tags: { type: [String], default: [] },

    seo: {
      metaTitle: { type: String, default: '' },
      metaDescription: { type: String, default: '' },
    },

    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

productSchema.pre('validate', function (next) {
  if (this.name) this.slug = slugify(this.name, { lower: true, strict: true }) + '-' + Date.now().toString(36);
  next();
});

productSchema.index({ name: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Product', productSchema);
