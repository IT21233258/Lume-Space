const express = require('express');
const { body } = require('express-validator');
const {
  createRoom,
  getRooms,
  getRoomById,
  updateRoom,
  deleteRoom,
} = require('../controllers/roomController');
const { protect, requireAdmin } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.get('/', getRooms);
router.get('/:id', getRoomById);

router.post(
  '/',
  protect,
  requireAdmin,
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('pricePerNight').isNumeric().withMessage('Price is required'),
  ],
  validate,
  createRoom
);

router.patch(
  '/:id',
  protect,
  requireAdmin,
  [
    body('pricePerNight')
      .optional()
      .isNumeric()
      .withMessage('Price must be numeric'),
    body('capacity')
      .optional()
      .isInt({ min: 1 })
      .withMessage('Capacity must be 1 or more'),
  ],
  validate,
  updateRoom
);

router.delete('/:id', protect, requireAdmin, deleteRoom);

module.exports = router;
