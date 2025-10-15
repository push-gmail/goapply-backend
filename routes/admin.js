const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const checkRole = require('../middlewares/roleCheck');
const User = require('../models/User');

// GET /api/admin/users — list all users
router.get('/users', auth, checkRole(['admin']), async (req, res, next) => {
  try {
    const users = await User.find().select('-passwordHash');
    res.json(users);
  } catch (err) { next(err); }
});

module.exports = router;
