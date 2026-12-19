// ข้อมูลตัวอย่างสำหรับทดสอบระบบ (ยังไม่ต่อ database)
// เมื่อต่อ database จริงในอนาคต ให้ย้ายข้อมูลชุดนี้ไปเก็บในฐานข้อมูลแทน

import type { RouteInfo, TrafficReport } from "@/shared/types";

export const sampleRoutes: RouteInfo[] = [
  {
    id: "route-1",
    name: "ถนนหน้าโรงเรียน",
    description: "ช่วงเช้าหน้ารั้วโรงเรียนถึงป้ายรถเมล์",
  },
  {
    id: "route-2",
    name: "สี่แยกตลาด",
    description: "สี่แยกก่อนถึงโรงเรียน ฝั่งตลาดสด",
  },
  {
    id: "route-3",
    name: "ซอยหลังโรงเรียน",
    description: "ทางลัดหลังโรงเรียนที่นักเรียนมักใช้",
  },
  {
    id: "route-4",
    name: "ทางเข้าหมู่บ้าน",
    description: "ปากซอยหมู่บ้านถึงแยกเข้าโรงเรียน",
  },
];

export const sampleReports: TrafficReport[] = [
  {
    id: "report-1",
    routeId: "route-1",
    level: "jam",
    note: "รถติดยาวเลยป้ายรถเมล์ มีรถรับส่งจอดเยอะ",
    reportedBy: "ครูสมชาย",
    createdAt: "2026-12-19T00:15:00.000Z",
  },
  {
    id: "report-2",
    routeId: "route-2",
    level: "very_jam",
    note: "ไฟแดงยาวมาก รถต่อแถวข้ามแยก",
    reportedBy: "ครูวิภา",
    createdAt: "2026-12-19T00:20:00.000Z",
  },
  {
    id: "report-3",
    routeId: "route-3",
    level: "free",
    note: "โล่ง ขี่จักรยานผ่านได้สบาย",
    reportedBy: "เจ้าหน้าที่สมศักดิ์",
    createdAt: "2026-12-19T00:25:00.000Z",
  },
  {
    id: "report-4",
    routeId: "route-4",
    level: "slow",
    note: "รถเริ่มเยอะบริเวณปากซอย",
    reportedBy: "ครูสมชาย",
    createdAt: "2026-12-19T00:30:00.000Z",
  },
  {
    id: "report-5",
    routeId: "route-1",
    level: "slow",
    note: "เริ่มคล่องตัวขึ้นหลังจากรถรับส่งออกไป",
    reportedBy: "ครูวิภา",
    createdAt: "2026-12-19T00:45:00.000Z",
  },
];
