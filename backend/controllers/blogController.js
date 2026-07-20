const Blog = require('../models/Blog');

const getBlogs = async (req, res, next) => {
  try {
    const { category, search, page = 1, limit = 9 } = req.query;
    const query = { isPublished: true };
    if (category) query.category = category;
    if (search) query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { excerpt: { $regex: search, $options: 'i' } },
    ];

    const pageNum = Math.max(Number(page), 1);
    const limitNum = Math.min(Number(limit), 30);
    const skip = (pageNum - 1) * limitNum;

    const [blogs, total] = await Promise.all([
      Blog.find(query).sort({ createdAt: -1 }).skip(skip).limit(limitNum).select('-content'),
      Blog.countDocuments(query),
    ]);

    res.json({ success: true, count: blogs.length, total, page: pageNum, pages: Math.ceil(total / limitNum), data: blogs });
  } catch (error) {
    next(error);
  }
};

const getBlogBySlug = async (req, res, next) => {
  try {
    const blog = await Blog.findOneAndUpdate(
      { slug: req.params.slug, isPublished: true },
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!blog) return res.status(404).json({ success: false, message: 'Blog post not found' });

    const related = await Blog.find({ category: blog.category, _id: { $ne: blog._id }, isPublished: true })
      .limit(3)
      .select('title slug coverImage excerpt');

    res.json({ success: true, data: blog, related });
  } catch (error) {
    next(error);
  }
};

const getBlogById = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog post not found' });
    res.json({ success: true, data: blog });
  } catch (error) {
    next(error);
  }
};

const createBlog = async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (typeof body.tags === 'string') body.tags = body.tags.split(',').map((t) => t.trim()).filter(Boolean);
    if (req.file) body.coverImage = { url: req.file.path, publicId: req.file.filename };
    const blog = await Blog.create(body);
    res.status(201).json({ success: true, data: blog });
  } catch (error) {
    next(error);
  }
};

const updateBlog = async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (typeof body.tags === 'string') body.tags = body.tags.split(',').map((t) => t.trim()).filter(Boolean);
    if (req.file) body.coverImage = { url: req.file.path, publicId: req.file.filename };
    delete body.slug;
    const blog = await Blog.findByIdAndUpdate(req.params.id, body, { new: true, runValidators: true });
    if (!blog) return res.status(404).json({ success: false, message: 'Blog post not found' });
    res.json({ success: true, data: blog });
  } catch (error) {
    next(error);
  }
};

const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog post not found' });
    res.json({ success: true, message: 'Blog post deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getBlogs, getBlogBySlug, getBlogById, createBlog, updateBlog, deleteBlog };
