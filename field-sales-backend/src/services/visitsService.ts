import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Haversine formula to calculate distance in meters
function getDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371e3; // Earth radius in meters
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export const processCheckIn = async (payload: any) => {
  // 1. Fetch Store
  const store = await prisma.store.findUnique({ where: { id: payload.store_id } });
  if (!store) {
    return { success: false, error: 'Store not found' };
  }

  let fraud_flag = false;
  let fraud_reason: string | null = null;

  // 2. Distance Validation
  const distance = getDistance(payload.lat, payload.lng, store.lat, store.lng);
  if (distance > store.allowed_radius) {
    return { success: false, error: `Location too far: ${Math.round(distance)}m away (max ${store.allowed_radius}m)` };
  }

  // 3. Fraud Detection: Mock Location
  if (payload.is_mock_location) {
    fraud_flag = true;
    fraud_reason = 'Mock Location Detected';
  }

  // 4. Duplicate Check
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const existingVisit = await prisma.checkIn.findFirst({
    where: {
      sales_agent_id: payload.sales_agent_id,
      store_id: payload.store_id,
      check_in_time: { gte: startOfDay }
    }
  });

  if (existingVisit) {
    return { success: false, error: 'Already checked in to this store today' };
  }

  // Record Check-in
  const checkIn = await prisma.checkIn.create({
    data: {
      sales_agent_id: payload.sales_agent_id,
      store_id: store.id,
      lat: payload.lat,
      lng: payload.lng,
      photo_url: payload.photo_url,
      fraud_flag,
      fraud_reason
    }
  });

  return { success: true, data: checkIn };
};
