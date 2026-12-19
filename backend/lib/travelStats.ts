// คำนวณสถิติและสถานะรถติดจากข้อมูลเวลาเดินทาง

import { travelTimeRecords } from "@/backend/data/travelTimeData";
import type {
  CongestionLevel,
  DailyTravelStat,
  TravelSummary,
  TravelTimeData,
  TravelTimeRecord,
} from "@/shared/types";

/**
 * เกณฑ์แบ่งระดับจากเวลาเดินทาง (นาที)
 * - 0-8 นาที  = โล่ง
 * - 9-12 นาที = ช้า
 * - 13-16 นาที = ติด
 * - 17 นาทีขึ้นไป = ติดมาก
 */
export const MINUTES_THRESHOLDS = {
  free: 8,
  slow: 12,
  jam: 16,
} as const;

export function levelFromMinutes(minutes: number): CongestionLevel {
  if (minutes <= MINUTES_THRESHOLDS.free) return "free";
  if (minutes <= MINUTES_THRESHOLDS.slow) return "slow";
  if (minutes <= MINUTES_THRESHOLDS.jam) return "jam";
  return "very_jam";
}

/** เลือกระดับที่รุนแรงที่สุดจากรายการที่ส่งมา */
export function worstLevel(levels: CongestionLevel[]): CongestionLevel | null {
  if (levels.length === 0) return null;
  const order: CongestionLevel[] = ["free", "slow", "jam", "very_jam"];
  return levels.reduce((worst, level) =>
    order.indexOf(level) > order.indexOf(worst) ? level : worst,
  );
}

function average(values: number[]): number {
  if (values.length === 0) return 0;
  const sum = values.reduce((total, value) => total + value, 0);
  return Math.round((sum / values.length) * 10) / 10;
}

/** สร้างข้อมูลสถิติทั้งหมดจากรายการเวลาเดินทาง */
export function getTravelTimeData(): TravelTimeData {
  const records = [...travelTimeRecords].sort((a, b) =>
    a.date === b.date
      ? a.leaveHome.localeCompare(b.leaveHome)
      : a.date.localeCompare(b.date),
  );

  const recordsByDate = new Map<string, TravelTimeRecord[]>();
  for (const record of records) {
    const list = recordsByDate.get(record.date) ?? [];
    list.push(record);
    recordsByDate.set(record.date, list);
  }

  const daily: DailyTravelStat[] = [...recordsByDate.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, dayRecords]) => {
      const durations = dayRecords.map((record) => record.durationMinutes);
      const avgMinutes = average(durations);
      return {
        date,
        trips: dayRecords.length,
        avgMinutes,
        minMinutes: Math.min(...durations),
        maxMinutes: Math.max(...durations),
        level: levelFromMinutes(avgMinutes),
      };
    });

  const allDurations = records.map((record) => record.durationMinutes);
  const summary: TravelSummary = {
    totalTrips: records.length,
    avgMinutes: average(allDurations),
    minMinutes: allDurations.length ? Math.min(...allDurations) : 0,
    maxMinutes: allDurations.length ? Math.max(...allDurations) : 0,
    level: levelFromMinutes(average(allDurations)),
  };

  return { records, daily, summary };
}
