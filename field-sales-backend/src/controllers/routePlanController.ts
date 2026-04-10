import { Request, Response } from 'express';
import { getDailyRoutes, createRoutePlan } from '../services/routePlanService';
import { z } from 'zod';

export const getTodayRoutes = async (req: Request, res: Response) => {
  try {
    // In a real app, the agent ID would come from the auth token (req.user.id)
    // Here we read from query param for scaffolding purposes
    const salesAgentId = req.query.agentId as string;
    
    if (!salesAgentId) {
      return res.status(400).json({ error: 'agentId query parameter is required' });
    }

    const today = new Date();
    const routes = await getDailyRoutes(salesAgentId, today);

    return res.status(200).json({ data: routes });
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
};

const createRouteSchema = z.object({
  sales_agent_id: z.string().uuid(),
  scheduled_date: z.string().datetime()
});

export const createRoute = async (req: Request, res: Response) => {
  try {
    const payload = createRouteSchema.parse(req.body);
    const date = new Date(payload.scheduled_date);
    
    const route = await createRoutePlan(payload.sales_agent_id, date);
    return res.status(201).json({ data: route });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation failed', details: error.errors });
    }
    return res.status(500).json({ error: 'Internal server error' });
  }
};
