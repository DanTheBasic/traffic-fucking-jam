// ตรวจสอบข้อมูลที่ frontend ส่งเข้ามาก่อนบันทึก

import { CONGESTION_LEVELS } from "@/shared/types";
import type { CongestionLevel, NewReportInput } from "@/shared/types";

export type ValidationResult =
  | { ok: true; value: NewReportInput }
  | { ok: false; error: string };

const MAX_NOTE_LENGTH = 200;
const MAX_NAME_LENGTH = 50;

export function validateNewReport(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: "ข้อมูลที่ส่งมาต้องเป็น JSON object" };
  }

  const input = body as Record<string, unknown>;

  const routeId = typeof input.routeId === "string" ? input.routeId.trim() : "";
  if (!routeId) {
    return { ok: false, error: "กรุณาระบุ routeId (เส้นทาง)" };
  }

  const level = typeof input.level === "string" ? input.level.trim() : "";
  if (!CONGESTION_LEVELS.includes(level as CongestionLevel)) {
    return {
      ok: false,
      error: `level ต้องเป็นหนึ่งใน: ${CONGESTION_LEVELS.join(", ")}`,
    };
  }

  const reportedBy =
    typeof input.reportedBy === "string" ? input.reportedBy.trim() : "";
  if (!reportedBy) {
    return { ok: false, error: "กรุณาระบุชื่อผู้รายงาน (reportedBy)" };
  }
  if (reportedBy.length > MAX_NAME_LENGTH) {
    return { ok: false, error: `ชื่อผู้รายงานยาวได้ไม่เกิน ${MAX_NAME_LENGTH} ตัวอักษร` };
  }

  const note = typeof input.note === "string" ? input.note.trim() : "";
  if (note.length > MAX_NOTE_LENGTH) {
    return { ok: false, error: `หมายเหตุยาวได้ไม่เกิน ${MAX_NOTE_LENGTH} ตัวอักษร` };
  }

  return {
    ok: true,
    value: {
      routeId,
      level: level as CongestionLevel,
      note,
      reportedBy,
    },
  };
}
