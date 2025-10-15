const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');

const User = require('../models/User');
const Profile = require('../models/Profile');
const authMiddleware = require('../middlewares/auth');

// POST /api/auth/register
router.post('/register', [
  body('email').isEmail(), 
  body('password').isLength({ min: 6 })
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, password, firstName, lastName } = req.body;
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'Email already registered' });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    user = new User({ email, passwordHash, firstName, lastName });
    await user.save();
    const { sendEmail } = require('../utils/sendEmail');
await sendEmail(email, 'Welcome to GoApply', `Hi ${firstName || ''}, welcome to GoApply!`);

    // create empty profile
    const profile = new Profile({ userId: user._id });
    await profile.save();
    


    const payload = { userId: user._id };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

    res.status(201).json({ token, user: { id: user._id, email: user.email, firstName, lastName } });
  } catch (err) { next(err); }
});

// POST /api/auth/login
router.post('/login', [
  body('email').isEmail(), body('password').exists()
], async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const payload = { userId: user._id };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

    res.json({ token, user: { id: user._id, email: user.email, firstName: user.firstName, lastName: user.lastName }});
  } catch (err) { next(err); }
});

// GET /api/auth/profile
router.get('/profile', authMiddleware, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.userId).select('-passwordHash');
    const profile = await Profile.findOne({ userId: req.user.userId });
    res.json({ user, profile });
  } catch (err) { next(err); }
});

// PUT /api/auth/profile to update profile
router.put('/profile', authMiddleware, async (req, res, next) => {
  try {
    const update = req.body;
    update.updatedAt = Date.now();
    const profile = await Profile.findOneAndUpdate({ userId: req.user.userId }, update, { new: true, upsert: true });
    res.json(profile);
  } catch (err) { next(err); }
});

// POST /api/auth/logout (stateless JWT) — handle client side by deleting token or maintain blacklist
router.post('/logout', authMiddleware, async (req, res) => {
  // Option 1: client deletes token
  // Option 2: server stores token in blacklist (not implemented here)
  res.json({ message: 'Logged out (client should delete token). Implement token blacklist if needed.' });
});

module.exports = router;
