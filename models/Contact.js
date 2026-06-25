const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true },
  phone: { type: String, required: true },
  message: { type: String, required: true },
  source: { type: String, default: 'contact-form' },
  status: { type: String, enum: ['new', 'read', 'responded'], default: 'new' },
  notes: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Contact', contactSchema);
