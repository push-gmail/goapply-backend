const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// POST /api/payments -> create payment intent
router.post('/', auth, async (req, res, next) => {
  try {
    const { amount, currency='usd', applicationId } = req.body;
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency,
      metadata: { applicationId, userId: req.user.userId }
    });
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) { next(err); }
});

module.exports = router;
