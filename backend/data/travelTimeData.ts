// ข้อมูลเวลาเดินทางจากตารางที่เก็บไว้ (วันที่ออกจากบ้าน -> ถึงโรงเรียน)
// ใช้เป็นข้อมูลตัวอย่างสำหรับคำนวณสถานะจราจรอัตโนมัติ

import type { TravelTimeRecord } from "@/shared/types";

export const travelTimeRecords: TravelTimeRecord[] = [
  // 12/14/2026
  { id: "tt-01", date: "2026-12-14", leaveHome: "06:50", arriveSchool: "07:10", durationMinutes: 20 },
  { id: "tt-02", date: "2026-12-14", leaveHome: "06:30", arriveSchool: "06:40", durationMinutes: 10 },
  { id: "tt-03", date: "2026-12-14", leaveHome: "06:17", arriveSchool: "06:25", durationMinutes: 8 },
  { id: "tt-04", date: "2026-12-14", leaveHome: "06:45", arriveSchool: "07:00", durationMinutes: 15 },
  { id: "tt-05", date: "2026-12-14", leaveHome: "06:55", arriveSchool: "07:02", durationMinutes: 7 },
  { id: "tt-06", date: "2026-12-14", leaveHome: "07:00", arriveSchool: "07:15", durationMinutes: 15 },
  { id: "tt-07", date: "2026-12-14", leaveHome: "07:20", arriveSchool: "07:25", durationMinutes: 5 },
  { id: "tt-08", date: "2026-12-14", leaveHome: "07:15", arriveSchool: "07:33", durationMinutes: 18 },
  { id: "tt-09", date: "2026-12-14", leaveHome: "07:31", arriveSchool: "07:38", durationMinutes: 7 },

  // 12/15/2026
  { id: "tt-10", date: "2026-12-15", leaveHome: "06:55", arriveSchool: "07:00", durationMinutes: 5 },
  { id: "tt-11", date: "2026-12-15", leaveHome: "07:10", arriveSchool: "07:20", durationMinutes: 10 },
  { id: "tt-12", date: "2026-12-15", leaveHome: "06:48", arriveSchool: "06:57", durationMinutes: 9 },
  { id: "tt-13", date: "2026-12-15", leaveHome: "07:12", arriveSchool: "07:20", durationMinutes: 8 },
  { id: "tt-14", date: "2026-12-15", leaveHome: "06:30", arriveSchool: "06:33", durationMinutes: 3 },
  { id: "tt-15", date: "2026-12-15", leaveHome: "07:25", arriveSchool: "07:31", durationMinutes: 6 },

  // 12/17/2026
  { id: "tt-16", date: "2026-12-17", leaveHome: "07:38", arriveSchool: "07:39", durationMinutes: 1 },
  { id: "tt-17", date: "2026-12-17", leaveHome: "06:49", arriveSchool: "07:02", durationMinutes: 13 },
  { id: "tt-18", date: "2026-12-17", leaveHome: "06:55", arriveSchool: "07:05", durationMinutes: 10 },
  { id: "tt-19", date: "2026-12-17", leaveHome: "06:35", arriveSchool: "06:41", durationMinutes: 6 },
  { id: "tt-20", date: "2026-12-17", leaveHome: "07:12", arriveSchool: "07:24", durationMinutes: 12 },
  { id: "tt-21", date: "2026-12-17", leaveHome: "07:30", arriveSchool: "07:35", durationMinutes: 5 },

  // 12/18/2026
  { id: "tt-22", date: "2026-12-18", leaveHome: "07:10", arriveSchool: "07:20", durationMinutes: 10 },
  { id: "tt-23", date: "2026-12-18", leaveHome: "06:45", arriveSchool: "06:57", durationMinutes: 12 },
  { id: "tt-24", date: "2026-12-18", leaveHome: "06:50", arriveSchool: "07:05", durationMinutes: 15 },
  { id: "tt-25", date: "2026-12-18", leaveHome: "07:12", arriveSchool: "07:25", durationMinutes: 13 },
  { id: "tt-26", date: "2026-12-18", leaveHome: "07:32", arriveSchool: "07:38", durationMinutes: 6 },
];
