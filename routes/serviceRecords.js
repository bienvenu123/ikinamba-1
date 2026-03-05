const express = require('express');
const router = express.Router();
const {
  getAllServiceRecords,
  getServiceRecordById,
  getServiceRecordsByDriverId,
  createServiceRecord,
  updateServiceRecord,
  deleteServiceRecord,
} = require('../controllers/serviceRecordsController');

// GET    /api/service-records/driver/:driverId  - List records for a driver (before /:id)
router.get('/driver/:driverId', getServiceRecordsByDriverId);

// GET    /api/service-records       - List all (optional ?status=PENDING|IN_PROGRESS|COMPLETED)
router.get('/', getAllServiceRecords);

// GET    /api/service-records/:id   - Get one record by id
router.get('/:id', getServiceRecordById);

// POST   /api/service-records       - Create a record
router.post('/', createServiceRecord);

// PUT    /api/service-records/:id   - Update a record
router.put('/:id', updateServiceRecord);

// DELETE /api/service-records/:id   - Delete a record
router.delete('/:id', deleteServiceRecord);

module.exports = router;
