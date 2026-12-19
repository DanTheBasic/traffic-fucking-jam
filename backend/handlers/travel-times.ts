// Backend handler: ข้อมูลเวลาเดินทาง + สถิติรายวัน + สรุปภาพรวม

import { NextResponse } from "next/server";
import { getTravelTimeData } from "@/backend/lib/travelStats";

export async function getTravelTimes() {
  const data = getTravelTimeData();
  return NextResponse.json({ data });
}
