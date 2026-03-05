const express = require('express');
const router = express.Router();
const {
  getAllServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
} = require('../controllers/servicesController');

// GET    /api/services       - List all services
router.get('/', getAllServices);

// GET    /api/services/:id   - Get one service by id
router.get('/:id', getServiceById);

// POST   /api/services       - Create a service
router.post('/', createService);

// PUT    /api/services/:id   - Update a service
router.put('/:id', updateService);

// DELETE /api/services/:id   - Delete a service
router.delete('/:id', deleteService);

module.exports = router;
