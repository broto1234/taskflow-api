import { Request, Response } from 'express';
import {
  getAllUsers,
  updateUserRole,
} from '../services/user.service.js';
import { UserRole } from '../generated/prisma/client.js';
import { AppError } from '../errors/AppError.js';

export const getUsers = async (
  req: Request,
  res: Response
): Promise<void> => {

  const data = await getAllUsers();

  res.status(200).json({
    success: true,
    data,
  });
};

export const changeUserRole = async (
  req: Request,
  res: Response
): Promise<void> => {
  const userId = Number(req.params.id);
  const { role } = req.body;

  if (!Number.isInteger(userId) || userId <= 0) {
    throw new AppError('Invalid user ID', 400);
  }

  if (role !== UserRole.ADMIN && role !== UserRole.USER) {
    throw new AppError('Invalid user role', 400);
  }

  const adminId = req.userId;

  if (!adminId) {
    throw new AppError('Authentication required', 401);
  }

  const data = await updateUserRole(userId, role, adminId);

  res.status(200).json({
    success: true,
    message: 'User role updated successfully',
    data,
  });
};