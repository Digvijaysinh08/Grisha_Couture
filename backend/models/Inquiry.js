const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['contact', 'quote', 'sample'], default: 'contact' },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, default: '' },
    company: { type: String, default: '' },
    country: { type: String, default: '' },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', default: null },
    message: { type: String, required: true },
    quantity: { type: String, default: '' },
    status: { type: String, enum: ['new', 'in-progress', 'resolved'], default: 'new' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Inquiry', inquirySchema);
