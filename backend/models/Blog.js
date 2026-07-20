const mongoose = require('mongoose');
const slugify = require('slugify');

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    category: {
      type: String,
      enum: ['Fabric Knowledge', 'Fashion Trends', 'Embroidery', 'Export Tips', 'Wholesale Buying Guide'],
      default: 'Fabric Knowledge',
    },
    coverImage: { url: String, publicId: String },
    excerpt: { type: String, default: '' },
    content: { type: String, required: true },
    author: { type: String, default: 'Grisha Couture Team' },
    tags: { type: [String], default: [] },
    isPublished: { type: Boolean, default: true },
    seo: {
      metaTitle: { type: String, default: '' },
      metaDescription: { type: String, default: '' },
    },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

blogSchema.pre('validate', function (next) {
  if (this.title) this.slug = slugify(this.title, { lower: true, strict: true }) + '-' + Date.now().toString(36);
  next();
});

module.exports = mongoose.model('Blog', blogSchema);
