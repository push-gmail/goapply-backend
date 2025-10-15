const express = require('express');
const router = express.Router();
const University = require('../models/University');
const Program = require('../models/Program');

// GET /api/search/universities?q=
router.get('/universities', async (req, res, next) => {
  try {
    const q = req.query.q || '';
    const results = await University.find({ $text: { $search: q } }).limit(20);
    res.json(results);
  } catch (err) { next(err); }
});

// GET /api/search/programs?q=
router.get('/programs', async (req, res, next) => {
  try {
    const q = req.query.q || '';
    const results = await Program.find({ $text: { $search: q } }).limit(20);
    res.json(results);
  } catch (err) { next(err); }
});

module.exports = router;
