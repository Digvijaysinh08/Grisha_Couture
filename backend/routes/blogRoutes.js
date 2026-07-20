const express = require('express');
const { getBlogs, getBlogBySlug, getBlogById, createBlog, updateBlog, deleteBlog } = require('../controllers/blogController');
const { protect } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

const router = express.Router();

router.get('/', getBlogs);
router.get('/id/:id', protect, getBlogById);
router.get('/:slug', getBlogBySlug);
router.post('/', protect, upload.single('coverImage'), createBlog);
router.put('/:id', protect, upload.single('coverImage'), updateBlog);
router.delete('/:id', protect, deleteBlog);

module.exports = router;
