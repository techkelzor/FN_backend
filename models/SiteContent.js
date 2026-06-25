const mongoose = require('mongoose');

const siteContentSchema = new mongoose.Schema({
  page: { type: String, required: true },
  section: { type: String, required: true },
  data: { type: mongoose.Schema.Types.Mixed, required: true },
  updatedBy: { type: String, default: 'admin' },
}, { timestamps: true });

siteContentSchema.index({ page: 1, section: 1 }, { unique: true });

module.exports = mongoose.model('SiteContent', siteContentSchema);
