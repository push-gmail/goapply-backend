const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const upload = require('../middlewares/Upload');
const Document = require('../models/Document');
const fs = require('fs');

// GET /api/documents
router.get('/', auth, async (req, res, next) => {
  try {
    const docs = await Document.find({ userId: req.user.userId });
    res.json(docs);
  } catch (err) { next(err); }
});

// POST /api/documents
router.post('/', auth, upload.single('file'), async (req, res, next) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ message: 'No file uploaded' });
    const doc = new Document({
      userId: req.user.userId,
      applicationId: req.body.applicationId,
      type: req.body.type || 'other',
      url: `/uploads/${file.filename}`
    });
    await doc.save();
    res.status(201).json(doc);
  } catch (err) { next(err); }
});

// DELETE /api/documents/:id
router.delete('/:id', auth, async (req, res, next) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: 'Not found' });
    if (String(doc.userId) !== req.user.userId) return res.status(403).json({ message: 'Forbidden' });

    // delete file from disk
    const filepath = `.${doc.url}`;
    fs.unlink(filepath, (err) => { /* ignore error */ });

    await doc.remove();
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
