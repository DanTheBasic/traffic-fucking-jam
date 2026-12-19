// Backend handlers: รายงาน 1 รายการตาม id
// - findReport      : ดูรายงาน
// - deleteReportById: ลบรายงาน

import { NextResponse } from "next/server";
import { deleteReport, getReportById } from "@/backend/lib/store";

export async function findReport(id: string) {
  const report = getReportById(id);

  if (!report) {
    return NextResponse.json({ error: "ไม่พบรายงานนี้" }, { status: 404 });
  }

  return NextResponse.json({ data: report });
}

export async function deleteReportById(id: string) {
  const deleted = deleteReport(id);

  if (!deleted) {
    return NextResponse.json({ error: "ไม่พบรายงานนี้" }, { status: 404 });
  }

  return NextResponse.json({ data: deleted });
}
