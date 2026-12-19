// GET /api/travel-times -> backend/handlers/travel-times.ts

import { getTravelTimes } from "@/backend/handlers/travel-times";

export async function GET() {
  return getTravelTimes();
}
