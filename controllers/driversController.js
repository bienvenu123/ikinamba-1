const Driver = require('../models/Driver');

/**
 * Get all drivers (driver + car combined)
 * GET /api/drivers
 */
const getAllDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find().sort({ created_at: -1 });
    res.status(200).json({
      success: true,
      count: drivers.length,
      data: drivers,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to fetch drivers',
    });
  }
};

/**
 * Get a single driver by id
 * GET /api/drivers/:id
 */
const getDriverById = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id);
    if (!driver) {
      return res.status(404).json({
        success: false,
        message: 'Driver not found',
      });
    }
    res.status(200).json({
      success: true,
      data: driver,
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid driver id',
      });
    }
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to fetch driver',
    });
  }
};

/**
 * Create a new driver (with car details)
 * POST /api/drivers
 */
const createDriver = async (req, res) => {
  try {
    const { full_name, phone, plate_number, car_type, car_color } = req.body;
    const driver = await Driver.create({
      full_name,
      phone,
      plate_number,
      car_type,
      car_color,
    });
    res.status(201).json({
      success: true,
      data: driver,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'A driver with this plate number already exists',
      });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: err.message,
        errors: err.errors,
      });
    }
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to create driver',
    });
  }
};

/**
 * Update a driver by id
 * PUT /api/drivers/:id
 */
const updateDriver = async (req, res) => {
  try {
    const driver = await Driver.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!driver) {
      return res.status(404).json({
        success: false,
        message: 'Driver not found',
      });
    }
    res.status(200).json({
      success: true,
      data: driver,
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid driver id',
      });
    }
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'A driver with this plate number already exists',
      });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: err.message,
        errors: err.errors,
      });
    }
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to update driver',
    });
  }
};

/**
 * Delete a driver by id
 * DELETE /api/drivers/:id
 */
const deleteDriver = async (req, res) => {
  try {
    const driver = await Driver.findByIdAndDelete(req.params.id);
    if (!driver) {
      return res.status(404).json({
        success: false,
        message: 'Driver not found',
      });
    }
    res.status(200).json({
      success: true,
      data: {},
      message: 'Driver deleted successfully',
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid driver id',
      });
    }
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to delete driver',
    });
  }
};

module.exports = {
  getAllDrivers,
  getDriverById,
  createDriver,
  updateDriver,
  deleteDriver,
};
