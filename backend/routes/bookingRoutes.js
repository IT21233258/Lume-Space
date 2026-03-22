const express = require('express');
const { body } = require('express-validator');
const {
  createBooking,
  getMyBookings,
  getAllBookings,
  getBookingById,
  updateBookingStatus,
  cancelBooking,
  deleteBooking,
} = require('../controllers/bookingController');
const { protect, requireAdmin } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.post(
  '/',
  protect,
  [
    body('room').notEmpty().withMessage('Room id is required'),
    body('checkIn').notEmpty().withMessage('Check-in date is required'),
    body('checkOut').notEmpty().withMessage('Check-out date is required'),
    body('guests')
      .optional()
      .isInt({ min: 1 })
      .withMessage('Guests must be 1 or more'),
  ],
  validate,
  createBooking
);

router.get('/me', protect, getMyBookings);
router.get('/', protect, requireAdmin, getAllBookings);
router.get('/:id', protect, getBookingById);

router.patch(
  '/:id/status',
  protect,
  requireAdmin,
  [
    body('status')
      .optional()
      .isIn(['pending', 'confirmed', 'cancelled'])
      .withMessage('Invalid status'),
    body('paymentStatus')
      .optional()
      .isIn(['unpaid', 'paid', 'refunded'])
      .withMessage('Invalid payment status'),
  ],
  validate,
  updateBookingStatus
);

router.patch('/:id/cancel', protect, cancelBooking);
router.delete('/:id', protect, requireAdmin, deleteBooking);

module.exports = router;
