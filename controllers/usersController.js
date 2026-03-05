// usersController.js — FIXED VERSION
const User = require('../models/User');

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: users.length, data: users });
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ success: false, message: err.message || 'Failed to fetch users' });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.status(200).json({ success: true, data: user });
  } catch (err) {
    if (err.name === 'CastError') return res.status(400).json({ success: false, message: 'Invalid user id' });
    res.status(500).json({ success: false, message: err.message || 'Failed to fetch user' });
  }
};

const createUser = async (req, res) => {
  try {
    const { full_name, username, password, role } = req.body;
    const user = await User.create({ full_name, username, password, role });
    res.status(201).json({ success: true, data: user });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ success: false, message: 'Username already exists' });
    if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: err.message, errors: err.errors });
    console.error('Error creating user:', err);
    res.status(500).json({ success: false, message: err.message || 'Failed to create user' });
  }
};

// ✅ FIXED: Uses findById + save so pre('save') hook runs and hashes password
const updateUser = async (req, res) => {
  try {
    const { password, ...rest } = req.body;

    const user = await User.findById(req.params.id).select('+password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    Object.assign(user, rest);

    if (password && password !== '') {
      user.password = password; // pre('save') will hash this ✅
    }

    await user.save({ runValidators: true });

    res.status(200).json({ success: true, data: user.toJSON() });
  } catch (err) {
    if (err.name === 'CastError') return res.status(400).json({ success: false, message: 'Invalid user id' });
    if (err.code === 11000) return res.status(400).json({ success: false, message: 'Username already exists' });
    if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: err.message, errors: err.errors });
    console.error('Error updating user:', err);
    res.status(500).json({ success: false, message: err.message || 'Failed to update user' });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.status(200).json({ success: true, data: {}, message: 'User deleted successfully' });
  } catch (err) {
    if (err.name === 'CastError') return res.status(400).json({ success: false, message: 'Invalid user id' });
    console.error('Error deleting user:', err);
    res.status(500).json({ success: false, message: err.message || 'Failed to delete user' });
  }
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };
