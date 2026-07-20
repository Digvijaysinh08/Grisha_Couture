const mongoose = require('mongoose');

// Singleton document holding editable images used across static pages
// (Home hero, About "Our Story" + Manufacturing Facility section).
const siteContentSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'main', unique: true },

    heroImage: { url: String, publicId: String },
    heroVideo: { url: String, publicId: String },

    aboutStoryImage: { url: String, publicId: String },

    // Multiple manufacturing facility photos shown in a grid on the About page
    facilityImages: {
      type: [{ url: String, publicId: String }],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SiteContent', siteContentSchema);
