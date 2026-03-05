const Material = require('../models/Material');
const ServiceRecord = require('../models/ServiceRecord');

/**
 * Get all materials
 * GET /api/materials
 */
const getAllMaterials = async (req, res) => {
  try {
    const materials = await Material.find()
      .populate('service_record_id', 'driver_id service_id status check_in_time')
      .sort({ service_record_id: 1 });
    res.status(200).json({
      success: true,
      count: materials.length,
      data: materials,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to fetch materials',
    });
  }
};

/**
 * Get a single material by id
 * GET /api/materials/:id
 */
const getMaterialById = async (req, res) => {
  try {
    const material = await Material.findById(req.params.id).populate(
      'service_record_id',
      'driver_id service_id status check_in_time check_out_time'
    );
    if (!material) {
      return res.status(404).json({
        success: false,
        message: 'Material not found',
      });
    }
    res.status(200).json({
      success: true,
      data: material,
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid material id',
      });
    }
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to fetch material',
    });
  }
};

/**
 * Get materials by service record
 * GET /api/materials/service-record/:serviceRecordId
 */
const getMaterialsByServiceRecordId = async (req, res) => {
  try {
    const record = await ServiceRecord.findById(req.params.serviceRecordId);
    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Service record not found',
      });
    }
    const materials = await Material.find({ service_record_id: req.params.serviceRecordId });
    res.status(200).json({
      success: true,
      count: materials.length,
      data: materials,
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid service record id',
      });
    }
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to fetch materials',
    });
  }
};

/**
 * Create a new material
 * POST /api/materials
 */
const createMaterial = async (req, res) => {
  try {
    const { service_record_id, item_name, quantity, condition_note } = req.body;
    const record = await ServiceRecord.findById(service_record_id);
    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Service record not found',
      });
    }
    const material = await Material.create({
      service_record_id,
      item_name,
      quantity,
      condition_note: condition_note || '',
    });
    const populated = await Material.findById(material._id).populate(
      'service_record_id',
      'driver_id service_id status check_in_time'
    );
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
        message: 'Invalid service record id',
      });
    }
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to create material',
    });
  }
};

/**
 * Update a material by id
 * PUT /api/materials/:id
 */
const updateMaterial = async (req, res) => {
  try {
    const material = await Material.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    ).populate('service_record_id', 'driver_id service_id status check_in_time');
    if (!material) {
      return res.status(404).json({
        success: false,
        message: 'Material not found',
      });
    }
    res.status(200).json({
      success: true,
      data: material,
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid material id',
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
      message: err.message || 'Failed to update material',
    });
  }
};

/**
 * Delete a material by id
 * DELETE /api/materials/:id
 */
const deleteMaterial = async (req, res) => {
  try {
    const material = await Material.findByIdAndDelete(req.params.id);
    if (!material) {
      return res.status(404).json({
        success: false,
        message: 'Material not found',
      });
    }
    res.status(200).json({
      success: true,
      data: {},
      message: 'Material deleted successfully',
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid material id',
      });
    }
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to delete material',
    });
  }
};

module.exports = {
  getAllMaterials,
  getMaterialById,
  getMaterialsByServiceRecordId,
  createMaterial,
  updateMaterial,
  deleteMaterial,
};
