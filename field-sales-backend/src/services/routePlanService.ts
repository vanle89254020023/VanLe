import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getDailyRoutes = async (salesAgentId: string, date: Date) => {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  // Fetch route plans scheduled for the given agent today
  const routes = await prisma.routePlan.findMany({
    where: {
      sales_agent_id: salesAgentId,
      scheduled_date: {
        gte: startOfDay,
        lte: endOfDay
      }
    }
  });

  return routes;
};

// Helper function to create a test route plan
export const createRoutePlan = async (salesAgentId: string, scheduledDate: Date) => {
  const route = await prisma.routePlan.create({
    data: {
      sales_agent_id: salesAgentId,
      scheduled_date: scheduledDate,
      status: 'pending'
    }
  });
  return route;
};
