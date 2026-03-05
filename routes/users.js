const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require('../controllers/usersController');

// GET    /api/users       - List all users
router.get('/', getAllUsers);

// GET    /api/users/:id   - Get one user by id
router.get('/:id', getUserById);

// POST   /api/users       - Create a user
router.post('/', createUser);

// PUT    /api/users/:id   - Update a user
router.put('/:id', updateUser);

// DELETE /api/users/:id   - Delete a user
router.delete('/:id', deleteUser);

module.exports = router;
