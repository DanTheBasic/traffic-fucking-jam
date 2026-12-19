// Backend handler: รายการเส้นทางทั้งหมด + สถานะรถติดล่าสุดของแต่ละเส้นทาง

import { NextResponse } from "next/server";
import { getRouteStatuses } from "@/backend/lib/store";

export async function listRoutes() {
  const routes = getRouteStatuses();
  return NextResponse.json({ data: routes, count: routes.length });
}
