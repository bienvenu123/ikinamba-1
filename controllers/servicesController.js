const Service = require('../models/Service');

/**
 * Get all services
 * GET /api/services
 */
const getAllServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ service_name: 1 });
    res.status(200).json({
      success: true,
      count: services.length,
      data: services,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to fetch services',
    });
  }
};

/**
 * Get a single service by id
 * GET /api/services/:id
 */
const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }
    res.status(200).json({
      success: true,
      data: service,
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid service id',
      });
    }
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to fetch service',
    });
  }
};

/**
 * Create a new service
 * POST /api/services
 */
const createService = async (req, res) => {
  try {
    const { service_name, price, description } = req.body;
    const service = await Service.create({
      service_name,
      price,
      description: description || '',
    });
    res.status(201).json({
      success: true,
      data: service,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'A service with this name already exists',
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
      message: err.message || 'Failed to create service',
    });
  }
};

/**
 * Update a service by id
 * PUT /api/services/:id
 */
const updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }
    res.status(200).json({
      success: true,
      data: service,
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid service id',
      });
    }
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'A service with this name already exists',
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
      message: err.message || 'Failed to update service',
    });
  }
};

/**
 * Delete a service by id
 * DELETE /api/services/:id
 */
const deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }
    res.status(200).json({
      success: true,
      data: {},
      message: 'Service deleted successfully',
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid service id',
      });
    }
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to delete service',
    });
  }
};

module.exports = {
  getAllServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
};
