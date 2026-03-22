const User = require('../models/User');
const Room = require('../models/Room');
const Booking = require('../models/Booking');
const asyncHandler = require('../utils/asyncHandler');

const getDashboardStats = asyncHandler(async (req, res) => {
  const [userCount, roomCount, bookingCount] = await Promise.all([
    User.countDocuments(),
    Room.countDocuments(),
    Booking.countDocuments(),
  ]);

  const revenueAgg = await Booking.aggregate([
    { $match: { status: 'confirmed', paymentStatus: 'paid' } },
    { $group: { _id: null, total: { $sum: '$totalPrice' } } },
  ]);

  const totalRevenue = revenueAgg.length > 0 ? revenueAgg[0].total : 0;

  res.status(200).json({
    success: true,
    data: {
      userCount,
      roomCount,
      bookingCount,
      totalRevenue,
    },
  });
});

module.exports = {
  getDashboardStats,
};
