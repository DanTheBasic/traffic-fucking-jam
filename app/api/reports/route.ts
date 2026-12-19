// GET  /api/reports -> backend/handlers/reports.ts (listReports)
// POST /api/reports -> backend/handlers/reports.ts (createReport)

import type { NextRequest } from "next/server";
import { createReport, listReports } from "@/backend/handlers/reports";

export async function GET(request: NextRequest) {
  return listReports(request);
}

export async function POST(request: Request) {
  return createReport(request);
}
