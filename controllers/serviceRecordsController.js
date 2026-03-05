const ServiceRecord = require('../models/ServiceRecord');
const Driver = require('../models/Driver');
const Service = require('../models/Service');
const User = require('../models/User');

/**
 * Get all service records
 * GET /api/service-records
 */
const getAllServiceRecords = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const records = await ServiceRecord.find(filter)
      .populate('driver_id', 'full_name phone plate_number car_type car_color')
      .populate('service_id', 'service_name price')
      .populate('handled_by', 'full_name username role')
      .sort({ check_in_time: -1 });
    res.status(200).json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to fetch service records',
    });
  }
};

/**
 * Get a single service record by id
 * GET /api/service-records/:id
 */
const getServiceRecordById = async (req, res) => {
  try {
    const record = await ServiceRecord.findById(req.params.id)
      .populate('driver_id', 'full_name phone plate_number car_type car_color')
      .populate('service_id', 'service_name price description')
      .populate('handled_by', 'full_name username role');
    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Service record not found',
      });
    }
    res.status(200).json({
      success: true,
      data: record,
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid record id',
      });
    }
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to fetch service record',
    });
  }
};

/**
 * Get service records by driver
 * GET /api/service-records/driver/:driverId
 */
const getServiceRecordsByDriverId = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.driverId);
    if (!driver) {
      return res.status(404).json({
        success: false,
        message: 'Driver not found',
      });
    }
    const records = await ServiceRecord.find({ driver_id: req.params.driverId })
      .populate('service_id', 'service_name price')
      .populate('handled_by', 'full_name username role')
      .sort({ check_in_time: -1 });
    res.status(200).json({
      success: true,
      count: records.length,
      data: records,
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
      message: err.message || 'Failed to fetch service records',
    });
  }
};

/**
 * Create a new service record
 * POST /api/service-records
 */
const createServiceRecord = async (req, res) => {
  try {
    const { driver_id, service_id, handled_by, status, check_in_time, check_out_time } = req.body;
    const driver = await Driver.findById(driver_id);
    if (!driver) {
      return res.status(404).json({
        success: false,
        message: 'Driver not found',
      });
    }
    const service = await Service.findById(service_id);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }
    const user = await User.findById(handled_by);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User (handled_by) not found',
      });
    }
    const record = await ServiceRecord.create({
      driver_id,
      service_id,
      handled_by,
      status: status || 'PENDING',
      check_in_time: check_in_time || new Date(),
      check_out_time: check_out_time || null,
    });
    const populated = await ServiceRecord.findById(record._id)
      .populate('driver_id', 'full_name phone plate_number car_type car_color')
      .populate('service_id', 'service_name price')
      .populate('handled_by', 'full_name username role');
    res.status(201).json({
      success: true,
      data: populated,
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: err.message,
        errors: err.errors,
      });
    }
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid driver, service, or user id',
      });
    }
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to create service record',
    });
  }
};

/**
 * Update a service record by id
 * PUT /api/service-records/:id
 */
const updateServiceRecord = async (req, res) => {
  try {
    const record = await ServiceRecord.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    )
      .populate('driver_id', 'full_name phone plate_number car_type car_color')
      .populate('service_id', 'service_name price')
      .populate('handled_by', 'full_name username role');
    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Service record not found',
      });
    }
    res.status(200).json({
      success: true,
      data: record,
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid record id',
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
      message: err.message || 'Failed to update service record',
    });
  }
};

/**
 * Delete a service record by id
 * DELETE /api/service-records/:id
 */
const deleteServiceRecord = async (req, res) => {
  try {
    const record = await ServiceRecord.findByIdAndDelete(req.params.id);
    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Service record not found',
      });
    }
    res.status(200).json({
      success: true,
      data: {},
      message: 'Service record deleted successfully',
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid record id',
      });
    }
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to delete service record',
    });
  }
};

module.exports = {
  getAllServiceRecords,
  getServiceRecordById,
  getServiceRecordsByDriverId,
  createServiceRecord,
  updateServiceRecord,
  deleteServiceRecord,
};
