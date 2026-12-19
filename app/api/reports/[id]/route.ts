// GET    /api/reports/:id  -> ดูรายงาน 1 รายการ
// DELETE /api/reports/:id  ->  ลบรายงาน 1 รายการ

import { NextResponse } from "next/server";
import { deleteReport, getReportById } from "@/lib/store";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const report = getReportById(id);

  if (!report) {
    return NextResponse.json({ error: "ไม่พบรายงานนี้" }, { status: 404 });
  }

  return NextResponse.json({ data: report });
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const deleted = deleteReport(id);

  if (!deleted) {
    return NextResponse.json({ error: "ไม่พบรายงานนี้" }, { status: 404 });
  }

  return NextResponse.json({ data: deleted });
}
