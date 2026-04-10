import { Router } from 'express';
import { getTodayRoutes, createRoute } from '../controllers/routePlanController';

const router = Router();

// GET /api/v1/routes/today?agentId=123
router.get('/today', getTodayRoutes);

// POST /api/v1/routes/
router.post('/', createRoute);

export default router;
