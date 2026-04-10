import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const POLICY_MIN_VISITS = 10;
const POLICY_MIN_ORDERS = 1;

export const evaluateDailyAttendance = async (salesAgentId: string, date: Date) => {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  // 1. Get total visits for the agent today
  const visitsCount = await prisma.checkIn.count({
    where: {
      sales_agent_id: salesAgentId,
      check_in_time: {
        gte: startOfDay,
        lte: endOfDay
      },
      fraud_flag: false // Exclude flagged points
    }
  });

  // 2. Get total orders for the day
  const ordersCount = await prisma.order.count({
    where: {
      sales_agent_id: salesAgentId,
      timestamp: {
        gte: startOfDay,
        lte: endOfDay
      },
      status: 'successful'
    }
  });

  // 3. Evaluate Policies (OR Condition as per requirements)
  const metMinVisits = visitsCount >= POLICY_MIN_VISITS;
  const hasOrders = ordersCount >= POLICY_MIN_ORDERS;

  const isValidDay = metMinVisits || hasOrders;

  // Add the record to DailyAttendance or return the results
  return {
    sales_agent_id: salesAgentId,
    date: startOfDay,
    is_valid_day: isValidDay,
    total_visits: visitsCount,
    total_orders: ordersCount
  };
};

export const runEndOfDayJob = async () => {
    // In production, this would be triggered by a Cron Scheduler (e.g. node-cron)
    console.log("Running EOD Attendance Evaluation...");
    // Retrieve all users mapped to DailyAttendance entries.
}
