const express = require('express');
const {
  getProducts,
  getProductBySlug,
  getProductById,
  createProduct,
  updateProduct,
  removeProductImage,
  deleteProduct,
} = require('../controllers/productController');
const { protect } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

const router = express.Router();

router.get('/', getProducts);
router.get('/id/:id', protect, getProductById);
router.get('/:slug', getProductBySlug);
router.post('/', protect, upload.array('images', 10), createProduct);
router.put('/:id', protect, upload.array('images', 10), updateProduct);
router.delete('/:id/images/:publicId', protect, removeProductImage);
router.delete('/:id', protect, deleteProduct);

module.exports = router;
