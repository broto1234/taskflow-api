import prisma from '../lib/prisma.js';
import { UserRole } from '../generated/prisma/client.js';
import { AppError } from '../errors/AppError.js';

export const getAllUsers = async () => {
  return await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

export const updateUserRole = async (
  userId: number,
  newRole: UserRole,
  adminId: number
) => {
  if (userId === adminId) {
    throw new AppError('You cannot change your own role', 403);
  }

  return await prisma.$transaction(async (tx) => {
    const targetUser = await tx.user.findUnique({
      where: { id: userId },
    });

    if (!targetUser) {
      throw new AppError('User not found', 404);
    }

    if (
      targetUser.role === UserRole.ADMIN &&
      newRole === UserRole.USER
    ) {
      const adminCount = await tx.user.count({
        where: { role: UserRole.ADMIN },
      });

      if (adminCount <= 1) {
        throw new AppError(
          'Cannot demote the last administrator',
          400
        );
      }
    }

    return await tx.user.update({
      where: { id: userId },
      data: { role: newRole },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  });
};