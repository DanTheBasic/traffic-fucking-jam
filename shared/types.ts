// ชนิดข้อมูลกลางของระบบ Traffic Jams ใช้ร่วมกันทั้ง backend และ frontend

/** ระดับความติด 4 ระดับ */
export const CONGESTION_LEVELS = ["free", "slow", "jam", "very_jam"] as const;

export type CongestionLevel = (typeof CONGESTION_LEVELS)[number];

/** ชื่อภาษาไทยของแต่ละระดับ เอาไว้แสดงผลบนหน้าเว็บ */
export const LEVEL_LABELS: Record<CongestionLevel, string> = {
  free: "โล่ง",
  slow: "ช้า",
  jam: "ติด",
  very_jam: "ติดมาก",
};

/** เส้นทางที่นักเรียนใช้เดินทาง (ข้อมูลหลัก) */
export interface RouteInfo {
  id: string;
  name: string;
  description: string;
}

/** รายงานสถานะรถติด 1 ครั้ง ที่นักเรียนส่งเข้ามา */
export interface TrafficReport {
  id: string;
  routeId: string;
  level: CongestionLevel;
  note: string;
  reportedBy: string;
  createdAt: string; // วันที่เวลาแบบ ISO เช่น "2026-12-19T07:30:00.000Z"
}

/** ข้อมูลเส้นทาง + สถานะล่าสุดที่คำนวณจากรายงาน */
export interface RouteStatus extends RouteInfo {
  latestLevel: CongestionLevel | null;
  latestReportAt: string | null;
  reportCount: number;
}

/** ข้อมูลที่ frontend ต้องส่งมาตอนสร้างรายงานใหม่ (ผ่าน POST /api/reports) */
export interface NewReportInput {
  routeId: string;
  level: CongestionLevel;
  note: string;
  reportedBy: string;
}

/** ข้อมูลเวลาเดินทาง 1 เที่ยว (ออกจากบ้าน -> ถึงโรงเรียน) */
export interface TravelTimeRecord {
  id: string;
  date: string; // YYYY-MM-DD
  leaveHome: string; // HH:MM
  arriveSchool: string; // HH:MM
  durationMinutes: number;
}

/** สรุปเวลาเดินทางของแต่ละวัน */
export interface DailyTravelStat {
  date: string;
  trips: number;
  avgMinutes: number;
  minMinutes: number;
  maxMinutes: number;
  level: CongestionLevel;
}

/** สรุปภาพรวมเวลาเดินทางทั้งหมด */
export interface TravelSummary {
  totalTrips: number;
  avgMinutes: number;
  minMinutes: number;
  maxMinutes: number;
  level: CongestionLevel;
}

/** ข้อมูลทั้งหมดที่ API /api/travel-times ส่งกลับ */
export interface TravelTimeData {
  records: TravelTimeRecord[];
  daily: DailyTravelStat[];
  summary: TravelSummary;
}
