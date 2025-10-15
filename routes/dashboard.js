const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const Application = require('../models/Application');

// GET /api/dashboard/overview
router.get('/overview', auth, async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const recent = await Application.find({ userId }).sort({ updatedAt: -1 }).limit(5);
    const total = await Application.countDocuments({ userId });
    // more stats can be added
    res.json({ totalApplications: total, recent });
  } catch (err) { next(err); }
});

// CRUD for applications
router.get('/applications', auth, async (req, res, next) => {
  try {
    const apps = await Application.find({ userId: req.user.userId });
    res.json(apps);
  } catch (err) { next(err); }
});

router.post('/applications', auth, async (req, res, next) => {
  try {
    const app = new Application({ ...req.body, userId: req.user.userId });
    await app.save();
    res.status(201).json(app);
  } catch (err) { next(err); }
});

router.get('/applications/:id', auth, async (req, res, next) => {
  try {
    const app = await Application.findById(req.params.id);
    if (!app) return res.status(404).json({ message: 'Application not found' });
    res.json(app);
  } catch (err) { next(err); }
});

router.put('/applications/:id', auth, async (req, res, next) => {
  try {
    const app = await Application.findOneAndUpdate({ _id: req.params.id, userId: req.user.userId }, { ...req.body, updatedAt: Date.now() }, { new: true });
    res.json(app);
  } catch (err) { next(err); }
});

router.delete('/applications/:id', auth, async (req, res, next) => {
  try {
    await Application.deleteOne({ _id: req.params.id, userId: req.user.userId });
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
