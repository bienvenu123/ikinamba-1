const express = require('express');
const router = express.Router();
const {
  getAllMaterials,
  getMaterialById,
  getMaterialsByServiceRecordId,
  createMaterial,
  updateMaterial,
  deleteMaterial,
} = require('../controllers/materialsController');

// GET    /api/materials/service-record/:serviceRecordId  - List materials for a wash session (before /:id)
router.get('/service-record/:serviceRecordId', getMaterialsByServiceRecordId);

// GET    /api/materials       - List all materials
router.get('/', getAllMaterials);

// GET    /api/materials/:id   - Get one material by id
router.get('/:id', getMaterialById);

// POST   /api/materials       - Create a material
router.post('/', createMaterial);

// PUT    /api/materials/:id   - Update a material
router.put('/:id', updateMaterial);

// DELETE /api/materials/:id   - Delete a material
router.delete('/:id', deleteMaterial);

module.exports = router;
