const asyncHandler = require('../utils/asyncHandler');

const createPaymentIntent = asyncHandler(async (req, res) => {
  const { amount, currency } = req.body;

  res.status(200).json({
    success: true,
    message: 'Payment intent placeholder',
    data: {
      amount: amount || 0,
      currency: currency || 'USD',
      clientSecret: 'placeholder_client_secret',
    },
  });
});

module.exports = {
  createPaymentIntent,
};
