// Backend handlers: รายการรายงานสถานะรถติด
// - listReports : ดูรายงานทั้งหมด (กรองด้วย ?routeId=... &level=... ได้)
// - createReport: เพิ่มรายงานใหม่

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { CONGESTION_LEVELS } from "@/shared/types";
import type { CongestionLevel } from "@/shared/types";
import { addReport, getReports, getRouteById } from "@/backend/lib/store";
import { validateNewReport } from "@/backend/lib/validation";

export async function listReports(request: NextRequest) {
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

export async function createReport(request: Request) {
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
