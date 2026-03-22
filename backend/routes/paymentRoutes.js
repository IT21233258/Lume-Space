const express = require('express');
const { body } = require('express-validator');
const { createPaymentIntent } = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.post(
  '/intent',
  protect,
  [
    body('amount').optional().isNumeric().withMessage('Amount must be numeric'),
    body('currency')
      .optional()
      .isLength({ min: 3 })
      .withMessage('Currency must be at least 3 chars'),
  ],
  validate,
  createPaymentIntent
);

module.exports = router;
