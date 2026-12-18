import { Router } from 'express';
import { getStats } from '../controllers/admin.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { requireRole } from '../middleware/role.middleware.js';
import { UserRole } from '../generated/prisma/client.js';

const adminRouter = Router();


/**
 * @swagger
 * /api/admin/stats:
 *   get:
 *     summary: Get admin dashboard statistics
 *     tags:
 *       - Admin
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Admin statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     totalUsers:
 *                       type: integer
 *                       example: 10
 *                     adminUsers:
 *                       type: integer
 *                       example: 2
 *                     regularUsers:
 *                       type: integer
 *                       example: 8
 *                     totalTasks:
 *                       type: integer
 *                       example: 25
 *       401:
 *         description: Authentication required
 *       403:
 *         description: Administrator access required
 */
// Only authenticated administrators can access admin statistics.
adminRouter.get(
  '/stats',
  authMiddleware,
  requireRole(UserRole.ADMIN),
  getStats
);

export default adminRouter;