const jwt = require('jsonwebtoken');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const signToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
});

const signup = asyncHandler(async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    const normalizedEmail = email?.toLowerCase().trim();

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email is already in use',
      });
    }

    const user = await User.create({
      name,
      email: normalizedEmail,
      password,
      phone,
    });

    const token = signToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error('Signup error:', error);
    const message = error?.message || 'Internal server error';
    const payload = {
      success: false,
      message,
    };

    if (process.env.NODE_ENV !== 'production') {
      payload.details = {
        name: error?.name,
        code: error?.code,
      };
    }

    res.status(500).json({
      ...payload,
    });
  }
});

const login = asyncHandler(async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email?.toLowerCase().trim();

    const user = await User.findOne({ email: normalizedEmail }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    const token = signToken(user._id);

    res.status(200).json({
      success: true,
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error('Login error:', error);
    const message = error?.message || 'Internal server error';
    const payload = {
      success: false,
      message,
    };

    if (process.env.NODE_ENV !== 'production') {
      payload.details = {
        name: error?.name,
        code: error?.code,
      };
    }

    res.status(500).json({
      ...payload,
    });
  }
});

module.exports = {
  signup,
  login,
};
