const express = require('express');
const router = express.Router();
const SiteContent = require('../models/SiteContent');
const { protect } = require('../middleware/auth');

// GET /api/content/:page - get all sections for a page
router.get('/:page', async (req, res) => {
  try {
    const docs = await SiteContent.find({ page: req.params.page });
    const content = {};
    docs.forEach(d => { content[d.section] = d.data; });
    res.json({ success: true, content });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/content/:page/:section
router.get('/:page/:section', async (req, res) => {
  try {
    const doc = await SiteContent.findOne({ page: req.params.page, section: req.params.section });
    if (!doc) return res.status(404).json({ success: false, message: 'Section not found' });
    res.json({ success: true, data: doc.data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/content/:page/:section (admin only)
router.put('/:page/:section', protect, async (req, res) => {
  try {
    const { data } = req.body;
    const doc = await SiteContent.findOneAndUpdate(
      { page: req.params.page, section: req.params.section },
      { data, updatedBy: req.admin.email },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ success: true, data: doc.data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/content (admin) - list all pages/sections
router.get('/', protect, async (req, res) => {
  try {
    const docs = await SiteContent.find({}, 'page section updatedAt').sort({ page: 1, section: 1 });
    res.json({ success: true, docs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
