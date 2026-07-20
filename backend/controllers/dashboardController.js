const Product = require('../models/Product');
const Category = require('../models/Category');
const Blog = require('../models/Blog');
const Inquiry = require('../models/Inquiry');
const Testimonial = require('../models/Testimonial');
const GalleryImage = require('../models/GalleryImage');

// @desc    Get dashboard summary stats
// @route   GET /api/dashboard/stats
// @access  Private/Admin
const getStats = async (req, res, next) => {
  try {
    const [productCount, categoryCount, blogCount, testimonialCount, galleryCount, newInquiries, totalInquiries, recentInquiries] =
      await Promise.all([
        Product.countDocuments(),
        Category.countDocuments(),
        Blog.countDocuments(),
        Testimonial.countDocuments(),
        GalleryImage.countDocuments(),
        Inquiry.countDocuments({ status: 'new' }),
        Inquiry.countDocuments(),
        Inquiry.find().sort({ createdAt: -1 }).limit(5),
      ]);

    res.json({
      success: true,
      data: {
        productCount,
        categoryCount,
        blogCount,
        testimonialCount,
        galleryCount,
        newInquiries,
        totalInquiries,
        recentInquiries,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats };
