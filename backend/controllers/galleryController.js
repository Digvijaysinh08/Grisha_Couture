const GalleryImage = require('../models/GalleryImage');
const { cloudinary } = require('../config/cloudinary');

// @desc    Get gallery images, optionally filtered by category
// @route   GET /api/gallery
// @access  Public
const getGalleryImages = async (req, res, next) => {
  try {
    const { category, all } = req.query;
    const query = {};
    if (category) query.category = category;
    if (all !== 'true') query.isActive = true;

    const images = await GalleryImage.find(query).sort({ category: 1, order: 1, createdAt: -1 });
    res.json({ success: true, count: images.length, data: images });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload a new gallery image
// @route   POST /api/gallery
// @access  Private/Admin
const createGalleryImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Image file is required (field name: image)' });
    }
    const { title, category, order, isActive } = req.body;
    const galleryImage = await GalleryImage.create({
      title,
      category,
      order: order || 0,
      isActive: isActive === undefined ? true : isActive,
      image: { url: req.file.path, publicId: req.file.filename },
    });
    res.status(201).json({ success: true, data: galleryImage });
  } catch (error) {
    next(error);
  }
};

// @desc    Update gallery image metadata (and optionally replace the file)
// @route   PUT /api/gallery/:id
// @access  Private/Admin
const updateGalleryImage = async (req, res, next) => {
  try {
    const body = { ...req.body };
    const existing = await GalleryImage.findById(req.params.id);
    if (!existing) return res.status(404).json({ success: false, message: 'Gallery image not found' });

    if (req.file) {
      await cloudinary.uploader.destroy(existing.image.publicId).catch(() => null);
      body.image = { url: req.file.path, publicId: req.file.filename };
    }

    const updated = await GalleryImage.findByIdAndUpdate(req.params.id, body, { new: true, runValidators: true });
    res.json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a gallery image
// @route   DELETE /api/gallery/:id
// @access  Private/Admin
const deleteGalleryImage = async (req, res, next) => {
  try {
    const image = await GalleryImage.findById(req.params.id);
    if (!image) return res.status(404).json({ success: false, message: 'Gallery image not found' });

    await cloudinary.uploader.destroy(image.image.publicId).catch(() => null);
    await image.deleteOne();
    res.json({ success: true, message: 'Gallery image deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getGalleryImages, createGalleryImage, updateGalleryImage, deleteGalleryImage };
