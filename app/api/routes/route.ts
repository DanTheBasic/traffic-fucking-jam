// GET /api/routes
// คืนรายการเส้นทางทั้งหมด พร้อมสถานะรถติดล่าสุดของแต่ละเส้นทาง

import { NextResponse } from "next/server";
import { getRouteStatuses } from "@/lib/store";

export async function GET() {
  const routes = getRouteStatuses();
  return NextResponse.json({ data: routes, count: routes.length });
}
