const express = require('express');
const router = express.Router();
const {
  getAllDrivers,
  getDriverById,
  createDriver,
  updateDriver,
  deleteDriver,
} = require('../controllers/driversController');

// GET    /api/drivers       - List all drivers (driver + car combined)
router.get('/', getAllDrivers);

// GET    /api/drivers/:id   - Get one driver by id
router.get('/:id', getDriverById);

// POST   /api/drivers       - Create a driver
router.post('/', createDriver);

// PUT    /api/drivers/:id   - Update a driver
router.put('/:id', updateDriver);

// DELETE /api/drivers/:id   - Delete a driver
router.delete('/:id', deleteDriver);

module.exports = router;
