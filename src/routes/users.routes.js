import express from 'express';
import {
  getAllUsers,
  getUserById,
  createUserController,
  updateUser,
  deleteUser,
} from '#controllers/user.controller.js';
import {
  authenticateToken,
  requireAdmin,
  requireOwnershipOrAdmin,
} from '#middleware/auth.middleware.js';

const router = express.Router();

// GET /api/users - Only admins can list all users
router.get('/', authenticateToken, requireAdmin, getAllUsers);

// GET /api/users/:id - Users can view their own profile, admins can view any
router.get('/:id', authenticateToken, requireOwnershipOrAdmin, getUserById);

// POST /api/users - Only admins can create users via this endpoint
router.post('/', authenticateToken, requireAdmin, createUserController);

// PATCH /api/users/:id - Users can update their own profile, admins can update any
router.patch('/:id', authenticateToken, updateUser);

// DELETE /api/users/:id - Users can delete their own account, admins can delete any
router.delete('/:id', authenticateToken, deleteUser);

export default router;
