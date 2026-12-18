import prisma from '../lib/prisma.js';
import { UserRole } from '../generated/prisma/client.js';

export const getAdminStats = async () => {
  const [
    totalUsers,
    adminUsers,
    regularUsers,
    totalTasks,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({
      where: { role: UserRole.ADMIN },
    }),
    prisma.user.count({
      where: { role: UserRole.USER },
    }),
    prisma.task.count(),
  ]);

  return {
    totalUsers,
    adminUsers,
    regularUsers,
    totalTasks,
  };
};