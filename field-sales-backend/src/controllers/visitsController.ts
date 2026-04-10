import { Request, Response } from 'express';
import { processCheckIn } from '../services/visitsService';
import { z } from 'zod';

const checkInSchema = z.object({
  sales_agent_id: z.string().uuid(),
  store_id: z.string().uuid(),
  lat: z.number(),
  lng: z.number(),
  is_mock_location: z.boolean().default(false),
  photo_url: z.string().url().optional()
});

export const checkIn = async (req: Request, res: Response) => {
  try {
    const payload = checkInSchema.parse(req.body);
    const result = await processCheckIn(payload);

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    return res.status(201).json({ data: result.data });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation failed', details: error.errors });
    }
    return res.status(500).json({ error: 'Internal server error' });
  }
};
