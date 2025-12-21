import logger from '#config/logger.js';
import { db } from '#config/database.js';
import { users } from '#models/user.model.js';
import { eq } from 'drizzle-orm';

export const getAllUsers = async () => {
  try {
    const allUsers = await db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        role: users.role,
        created_at: users.created_at,
        updated_at: users.updated_at,
      })
      .from(users);

    logger.info(`Retrieved ${allUsers.length} users`);
    return allUsers;
  } catch (e) {
    logger.error('Error retrieving users from database', e);
    throw new Error('Failed to retrieve users');
  }
};

export const getUserById = async (id) => {
  try {
    const [user] = await db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        role: users.role,
        created_at: users.created_at,
        updated_at: users.updated_at,
      })
      .from(users)
      .where(eq(users.id, id));

    if (!user) {
      throw new Error('User not found');
    }

    logger.info(`Retrieved user with ID: ${id}`);
    return user;
  } catch (e) {
    logger.error(`Error retrieving user with ID ${id}`, e);
    throw e;
  }
};

export const updateUser = async (id, updates) => {
  try {
    // First check if user exists
    const existingUser = await getUserById(id);
    if (!existingUser) {
      throw new Error('User not found');
    }

    // Add updated_at timestamp
    const updateData = {
      ...updates,
      updated_at: new Date(),
    };

    const [updatedUser] = await db
      .update(users)
      .set(updateData)
      .where(eq(users.id, id))
      .returning({
        id: users.id,
        name: users.name,
        email: users.email,
        role: users.role,
        created_at: users.created_at,
        updated_at: users.updated_at,
      });

    if (!updatedUser) {
      throw new Error('Failed to update user');
    }

    logger.info(`Updated user with ID: ${id}`);
    return updatedUser;
  } catch (e) {
    logger.error(`Error updating user with ID ${id}`, e);
    throw e;
  }
};

export const deleteUser = async (id) => {
  try {
    // First check if user exists
    const existingUser = await getUserById(id);
    if (!existingUser) {
      throw new Error('User not found');
    }

    const [deletedUser] = await db
      .delete(users)
      .where(eq(users.id, id))
      .returning({ id: users.id, email: users.email });

    if (!deletedUser) {
      throw new Error('Failed to delete user');
    }

    logger.info(`Deleted user with ID: ${id} (${deletedUser.email})`);
    return deletedUser;
  } catch (e) {
    logger.error(`Error deleting user with ID ${id}`, e);
    throw e;
  }
};