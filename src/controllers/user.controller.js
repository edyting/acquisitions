import logger from '#config/logger.js';
import { getAllUsers as getAllUsersService, getUserById as getUserByIdService, updateUser as updateUserService, deleteUser as deleteUserService } from '#services/users.service.js';
import { createUser } from '#services/auth.service.js';
import { updateUserSchema, userIdSchema, createUserSchema } from '#validations/users.validation.js';
import { formatValidationError } from '#utils/format.js';

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await getAllUsersService();
    
    logger.info('All users retrieved successfully');
    res.status(200).json(users);
  } catch (e) {
    logger.error('Error retrieving all users', e);
    next(e);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    // Validate the user ID parameter
    const idValidation = userIdSchema.safeParse({ id: req.params.id });
    if (!idValidation.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: formatValidationError(idValidation.error),
      });
    }

    const { id } = idValidation.data;
    const user = await getUserByIdService(id);
    
    logger.info(`User retrieved successfully: ${id}`);
    res.status(200).json(user);
  } catch (e) {
    logger.error('Error retrieving user by ID', e);
    
    if (e.message === 'User not found') {
      return res.status(404).json({ error: 'User not found' });
    }
    
    next(e);
  }
};

export const createUserController = async (req, res, next) => {
  try {
    // Validate the request body
    const validationResult = createUserSchema.safeParse(req.body);
    if (!validationResult.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: formatValidationError(validationResult.error),
      });
    }

    const { name, email, password, role } = validationResult.data;
    const user = await createUser({ name, email, password, role });

    logger.info(`User created successfully: ${email}`);
    res.status(201).json(user);
  } catch (e) {
    logger.error('Error creating user', e);

    if (e.message === 'user with this email already exists') {
      return res.status(409).json({ error: 'Email already exists' });
    }

    next(e);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    // Validate the user ID parameter
    const idValidation = userIdSchema.safeParse({ id: req.params.id });
    if (!idValidation.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: formatValidationError(idValidation.error),
      });
    }

    // Validate the request body
    const bodyValidation = updateUserSchema.safeParse(req.body);
    if (!bodyValidation.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: formatValidationError(bodyValidation.error),
      });
    }

    const { id } = idValidation.data;
    const updates = bodyValidation.data;
    
    // Check authorization for role updates
    if (updates.role && req.user.role !== 'admin') {
      return res.status(403).json({ 
        error: 'Only admin users can change user roles' 
      });
    }
    
    // Ensure users can only update their own information (unless admin)
    if (req.user.role !== 'admin' && req.user.id !== id) {
      return res.status(403).json({ 
        error: 'You can only update your own information' 
      });
    }

    const updatedUser = await updateUserService(id, updates);
    
    logger.info(`User updated successfully: ${id}`);
    res.status(200).json(updatedUser);
  } catch (e) {
    logger.error('Error updating user', e);
    
    if (e.message === 'User not found') {
      return res.status(404).json({ error: 'User not found' });
    }
    
    next(e);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    // Validate the user ID parameter
    const idValidation = userIdSchema.safeParse({ id: req.params.id });
    if (!idValidation.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: formatValidationError(idValidation.error),
      });
    }

    const { id } = idValidation.data;
    
    // Only admin users can delete users, or users can delete their own account
    if (req.user.role !== 'admin' && req.user.id !== id) {
      return res.status(403).json({ 
        error: 'You can only delete your own account or you need admin privileges' 
      });
    }

    const deletedUser = await deleteUserService(id);
    
    logger.info(`User deleted successfully: ${id}`);
    res.status(200).json({ 
      message: 'User deleted successfully',
      user: { id: deletedUser.id, email: deletedUser.email }
    });
  } catch (e) {
    logger.error('Error deleting user', e);
    
    if (e.message === 'User not found') {
      return res.status(404).json({ error: 'User not found' });
    }
    
    next(e);
  }
};
