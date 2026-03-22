const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const Room = require('../models/Room');
const asyncHandler = require('../utils/asyncHandler');

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const getNightsBetween = (checkIn, checkOut) => {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const msPerNight = 1000 * 60 * 60 * 24;
  return Math.ceil((end - start) / msPerNight);
};

const createBooking = asyncHandler(async (req, res) => {
  const { room: roomId, checkIn, checkOut, guests } = req.body;

  if (!isValidId(roomId)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid room id',
    });
  }

  const room = await Room.findById(roomId);
  if (!room) {
    return res.status(404).json({
      success: false,
      message: 'Room not found',
    });
  }

  if (!room.isAvailable) {
    return res.status(400).json({
      success: false,
      message: 'Room is not available',
    });
  }

  const nights = getNightsBetween(checkIn, checkOut);
  if (Number.isNaN(nights) || nights <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Invalid check-in/check-out dates',
    });
  }

  const totalPrice = req.body.totalPrice || nights * room.pricePerNight;

  const booking = await Booking.create({
    user: req.user._id,
    room: room._id,
    checkIn,
    checkOut,
    guests,
    totalPrice,
    status: 'pending',
    paymentStatus: 'unpaid',
  });

  res.status(201).json({
    success: true,
    data: booking,
  });
});

const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id })
    .populate('room')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    data: bookings,
  });
});

const getAllBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find()
    .populate('user', 'name email')
    .populate('room')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    data: bookings,
  });
});

const getBookingById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!isValidId(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid booking id',
    });
  }

  const booking = await Booking.findById(id)
    .populate('room')
    .populate('user', 'name email');

  if (!booking) {
    return res.status(404).json({
      success: false,
      message: 'Booking not found',
    });
  }

  const isOwner = booking.user && booking.user._id.toString() === req.user._id.toString();
  if (!isOwner && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Forbidden: access denied',
    });
  }

  res.status(200).json({
    success: true,
    data: booking,
  });
});

const updateBookingStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status, paymentStatus } = req.body;

  if (!isValidId(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid booking id',
    });
  }

  const booking = await Booking.findById(id);
  if (!booking) {
    return res.status(404).json({
      success: false,
      message: 'Booking not found',
    });
  }

  if (status) {
    booking.status = status;
  }

  if (paymentStatus) {
    booking.paymentStatus = paymentStatus;
  }

  await booking.save();

  res.status(200).json({
    success: true,
    data: booking,
  });
});

const cancelBooking = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!isValidId(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid booking id',
    });
  }

  const booking = await Booking.findById(id);
  if (!booking) {
    return res.status(404).json({
      success: false,
      message: 'Booking not found',
    });
  }

  if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Forbidden: access denied',
    });
  }

  booking.status = 'cancelled';
  await booking.save();

  res.status(200).json({
    success: true,
    data: booking,
  });
});

const deleteBooking = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!isValidId(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid booking id',
    });
  }

  const booking = await Booking.findByIdAndDelete(id);
  if (!booking) {
    return res.status(404).json({
      success: false,
      message: 'Booking not found',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Booking deleted',
  });
});

module.exports = {
  createBooking,
  getMyBookings,
  getAllBookings,
  getBookingById,
  updateBookingStatus,
  cancelBooking,
  deleteBooking,
};
