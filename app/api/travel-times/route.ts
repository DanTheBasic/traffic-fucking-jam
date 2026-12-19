// GET /api/travel-times
// คืนข้อมูลเวลาเดินทางทั้งหมด + สถิติรายวัน + สรุปภาพรวม

import { NextResponse } from "next/server";
import { getTravelTimeData } from "@/lib/travelStats";

export async function GET() {
  const data = getTravelTimeData();
  return NextResponse.json({ data });
}
