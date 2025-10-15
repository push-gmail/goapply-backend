const express = require('express');
const router = express.Router();

// POST /api/contact
router.post('/', async (req, res, next) => {
  try {
    const { name, email, phone, country, message } = req.body;

    // Instead of sending email, just log and return success
    console.log('Contact form submission:', { name, email, phone, country, message });

    res.json({ message: 'Sent (SMTP skipped for now)' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
