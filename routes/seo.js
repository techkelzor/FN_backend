const express = require('express');
const router = express.Router();
const SEO = require('../models/SEO');
const { protect } = require('../middleware/auth');

// GET /api/seo/:page
router.get('/:page', async (req, res) => {
  try {
    const seo = await SEO.findOne({ page: req.params.page });
    if (!seo) return res.status(404).json({ success: false, message: 'SEO not found' });
    res.json({ success: true, seo });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/seo (admin)
router.get('/', protect, async (req, res) => {
  try {
    const seos = await SEO.find({}).sort({ page: 1 });
    res.json({ success: true, seos });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/seo/:page (admin)
router.put('/:page', protect, async (req, res) => {
  try {
    const seo = await SEO.findOneAndUpdate(
      { page: req.params.page },
      req.body,
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ success: true, seo });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
