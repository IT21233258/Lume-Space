const express = require('express');
const { getDashboardStats } = require('../controllers/adminController');
const { protect, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/dashboard', protect, requireAdmin, getDashboardStats);

module.exports = router;
