// GET  /api/reports  -> ดูรายงานทั้งหมด (กรองด้วย ?routeId=... &level=... ได้)
// POST /api/reports  ->  เพิ่มรายงานสถานะรถติดใหม่

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { CONGESTION_LEVELS } from "@/lib/types";
import type { CongestionLevel } from "@/lib/types";
import { addReport, getReports, getRouteById } from "@/lib/store";
import { validateNewReport } from "@/lib/validation";

export async function GET(request: NextRequest) {
  const routeId = request.nextUrl.searchParams.get("routeId") ?? undefined;
  const levelParam = request.nextUrl.searchParams.get("level") ?? undefined;

  if (levelParam && !CONGESTION_LEVELS.includes(levelParam as CongestionLevel)) {
    return NextResponse.json(
      { error: `level ต้องเป็นหนึ่งใน: ${CONGESTION_LEVELS.join(", ")}` },
      { status: 400 },
    );
  }

  const reports = getReports({
    routeId,
    level: levelParam as CongestionLevel | undefined,
  });

  return NextResponse.json({ data: reports, count: reports.length });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "อ่านข้อมูล JSON ไม่ได้ กรุณาส่งข้อมูลเป็น JSON" },
      { status: 400 },
    );
  }

  const result = validateNewReport(body);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  if (!getRouteById(result.value.routeId)) {
    return NextResponse.json(
      { error: `ไม่พบเส้นทางรหัส "${result.value.routeId}"` },
      { status: 400 },
    );
  }

  const report = addReport(result.value);
  return NextResponse.json({ data: report }, { status: 201 });
}
