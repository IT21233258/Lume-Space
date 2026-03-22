const express = require('express');
const { body } = require('express-validator');
const {
  getMe,
  updateMe,
  getUsers,
  getUserById,
  updateUserById,
  deleteUserById,
} = require('../controllers/userController');
const { protect, requireAdmin } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.get('/me', protect, getMe);
router.patch(
  '/me',
  protect,
  [
    body('name').optional().trim().notEmpty().withMessage('Name is required'),
    body('password')
      .optional()
      .isLength({ min: 6 })
      .withMessage('Password must be 6+ chars'),
  ],
  validate,
  updateMe
);

router.get('/', protect, requireAdmin, getUsers);
router.get('/:id', protect, requireAdmin, getUserById);
router.patch(
  '/:id',
  protect,
  requireAdmin,
  [
    body('role')
      .optional()
      .isIn(['customer', 'admin'])
      .withMessage('Invalid role'),
  ],
  validate,
  updateUserById
);
router.delete('/:id', protect, requireAdmin, deleteUserById);

module.exports = router;
