const mongoose = require('mongoose');
const Room = require('../models/Room');
const asyncHandler = require('../utils/asyncHandler');

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const createRoom = asyncHandler(async (req, res) => {
  const room = await Room.create(req.body);

  res.status(201).json({
    success: true,
    data: room,
  });
});

const getRooms = asyncHandler(async (req, res) => {
  const filters = {};

  if (req.query.available) {
    filters.isAvailable = req.query.available === 'true';
  }

  if (req.query.type) {
    filters.type = req.query.type;
  }

  if (req.query.capacity) {
    filters.capacity = { $gte: Number(req.query.capacity) };
  }

  if (req.query.minPrice || req.query.maxPrice) {
    filters.pricePerNight = {};
    if (req.query.minPrice) {
      filters.pricePerNight.$gte = Number(req.query.minPrice);
    }
    if (req.query.maxPrice) {
      filters.pricePerNight.$lte = Number(req.query.maxPrice);
    }
  }

  const rooms = await Room.find(filters).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    data: rooms,
  });
});

const getRoomById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!isValidId(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid room id',
    });
  }

  const room = await Room.findById(id);
  if (!room) {
    return res.status(404).json({
      success: false,
      message: 'Room not found',
    });
  }

  res.status(200).json({
    success: true,
    data: room,
  });
});

const updateRoom = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!isValidId(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid room id',
    });
  }

  const room = await Room.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!room) {
    return res.status(404).json({
      success: false,
      message: 'Room not found',
    });
  }

  res.status(200).json({
    success: true,
    data: room,
  });
});

const deleteRoom = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!isValidId(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid room id',
    });
  }

  const room = await Room.findByIdAndDelete(id);
  if (!room) {
    return res.status(404).json({
      success: false,
      message: 'Room not found',
    });
  }

  res.status(200).json({
    success: true,
    message: 'Room deleted',
  });
});

module.exports = {
  createRoom,
  getRooms,
  getRoomById,
  updateRoom,
  deleteRoom,
};
