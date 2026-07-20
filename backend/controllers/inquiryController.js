const Inquiry = require('../models/Inquiry');
const sendEmail = require('../utils/sendEmail');

// @desc    Create inquiry (contact / quote / sample request) + send notification email
// @route   POST /api/inquiries
// @access  Public
const createInquiry = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.create(req.body);

    const html = `
      <h2>New ${inquiry.type} inquiry - Grisha Couture</h2>
      <p><strong>Name:</strong> ${inquiry.name}</p>
      <p><strong>Email:</strong> ${inquiry.email}</p>
      <p><strong>Phone:</strong> ${inquiry.phone || '-'}</p>
      <p><strong>Company:</strong> ${inquiry.company || '-'}</p>
      <p><strong>Country:</strong> ${inquiry.country || '-'}</p>
      <p><strong>Quantity:</strong> ${inquiry.quantity || '-'}</p>
      <p><strong>Message:</strong><br/>${inquiry.message}</p>
    `;

    sendEmail({
      to: process.env.NOTIFY_EMAIL,
      subject: `New ${inquiry.type} inquiry from ${inquiry.name}`,
      html,
      replyTo: inquiry.email,
    }).catch((err) => console.error('Email send failed:', err.message));

    res.status(201).json({ success: true, message: 'Inquiry submitted successfully', data: inquiry });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all inquiries (admin)
// @route   GET /api/inquiries
// @access  Private/Admin
const getInquiries = async (req, res, next) => {
  try {
    const { status, type, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status) query.status = status;
    if (type) query.type = type;

    const pageNum = Math.max(Number(page), 1);
    const limitNum = Math.min(Number(limit), 100);
    const skip = (pageNum - 1) * limitNum;

    const [inquiries, total] = await Promise.all([
      Inquiry.find(query).populate('product', 'name slug').sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Inquiry.countDocuments(query),
    ]);

    res.json({ success: true, count: inquiries.length, total, page: pageNum, pages: Math.ceil(total / limitNum), data: inquiries });
  } catch (error) {
    next(error);
  }
};

const updateInquiryStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, { status }, { new: true, runValidators: true });
    if (!inquiry) return res.status(404).json({ success: false, message: 'Inquiry not found' });
    res.json({ success: true, data: inquiry });
  } catch (error) {
    next(error);
  }
};

const deleteInquiry = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
    if (!inquiry) return res.status(404).json({ success: false, message: 'Inquiry not found' });
    res.json({ success: true, message: 'Inquiry deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { createInquiry, getInquiries, updateInquiryStatus, deleteInquiry };
