// GET /api/routes -> backend/handlers/routes.ts

import { listRoutes } from "@/backend/handlers/routes";

export async function GET() {
  return listRoutes();
}
