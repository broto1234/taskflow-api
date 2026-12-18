import { Request, Response } from 'express';
import { getAdminStats } from '../services/admin.service.js';

export const getStats = async (
  _req: Request,
  res: Response
): Promise<void> => {
  const data = await getAdminStats();

  res.status(200).json({
    success: true,
    data,
  });
};