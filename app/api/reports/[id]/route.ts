// GET    /api/reports/:id -> backend/handlers/reports-id.ts (findReport)
// DELETE /api/reports/:id -> backend/handlers/reports-id.ts (deleteReportById)

import {
  deleteReportById,
  findReport,
} from "@/backend/handlers/reports-id";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  return findReport(id);
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  return deleteReportById(id);
}
