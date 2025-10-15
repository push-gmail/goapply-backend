const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/auth');
const Profile = require('../models/Profile');

// GET /api/profile -> get logged-in user's profile
router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const profile = await Profile.findOne({ userId: req.user.userId });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    res.json(profile);
  } catch (err) { next(err); }
});

// PUT /api/profile -> update profile
router.put('/', authMiddleware, async (req, res, next) => {
  try {
    const update = req.body;
    update.updatedAt = Date.now();
    const profile = await Profile.findOneAndUpdate(
      { userId: req.user.userId },
      update,
      { new: true, upsert: true }
    );
    res.json(profile);
  } catch (err) { next(err); }
});

module.exports = router;
