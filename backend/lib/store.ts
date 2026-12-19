// ที่เก็บข้อมูลชั่วคราวใน memory (ยังไม่ต่อ database)
// ข้อมูลจะหายทุกครั้งที่ปิดเซิร์ฟเวอร์ ซึ่งเหมาะกับช่วงทดสอบเท่านั้น

import { sampleReports, sampleRoutes } from "@/backend/data/sampleData";
import type {
  CongestionLevel,
  NewReportInput,
  RouteInfo,
  RouteStatus,
  TrafficReport,
} from "@/shared/types";

interface Store {
  routes: RouteInfo[];
  reports: TrafficReport[];
}

// เก็บไว้บน globalThis เพื่อไม่ให้ข้อมูลหายตอน Next.js โหลดไฟล์ใหม่ระหว่างพัฒนา
const globalForStore = globalThis as unknown as {
  __trafficJamStore?: Store;
};

function createStore(): Store {
  return {
    routes: sampleRoutes.map((route) => ({ ...route })),
    reports: sampleReports.map((report) => ({ ...report })),
  };
}

function getStore(): Store {
  if (!globalForStore.__trafficJamStore) {
    globalForStore.__trafficJamStore = createStore();
  }
  return globalForStore.__trafficJamStore;
}

/** รายการเส้นทางทั้งหมด */
export function getRoutes(): RouteInfo[] {
  return getStore().routes;
}

/** ค้นหาเส้นทางจาก id (คืนค่า undefined ถ้าไม่เจอ) */
export function getRouteById(id: string): RouteInfo | undefined {
  return getStore().routes.find((route) => route.id === id);
}

/** รายการรายงานทั้งหมด เรียงจากใหม่สุดไปเก่าสุด และกรองตามเงื่อนไขได้ */
export function getReports(filters?: {
  routeId?: string;
  level?: CongestionLevel;
}): TrafficReport[] {
  let reports = [...getStore().reports];

  if (filters?.routeId) {
    reports = reports.filter((report) => report.routeId === filters.routeId);
  }
  if (filters?.level) {
    reports = reports.filter((report) => report.level === filters.level);
  }

  return reports.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

/** ค้นหารายงานจาก id */
export function getReportById(id: string): TrafficReport | undefined {
  return getStore().reports.find((report) => report.id === id);
}

/** เพิ่มรายงานใหม่ แล้วคืนรายงานที่สร้างเสร็จ */
export function addReport(input: NewReportInput): TrafficReport {
  const report: TrafficReport = {
    id: `report-${crypto.randomUUID()}`,
    routeId: input.routeId,
    level: input.level,
    note: input.note,
    reportedBy: input.reportedBy,
    createdAt: new Date().toISOString(),
  };
  getStore().reports.push(report);
  return report;
}

/** ลบรายงานตาม id (คืนรายงานที่ถูกลบ หรือ null ถ้าไม่เจอ) */
export function deleteReport(id: string): TrafficReport | null {
  const store = getStore();
  const index = store.reports.findIndex((report) => report.id === id);
  if (index === -1) return null;
  const [deleted] = store.reports.splice(index, 1);
  return deleted;
}

/** สรุปรายการเส้นทางพร้อมสถานะรถติดล่าสุดของแต่ละเส้นทาง */
export function getRouteStatuses(): RouteStatus[] {
  const reports = getReports(); // เรียงใหม่สุดก่อนแล้ว

  return getRoutes().map((route) => {
    const routeReports = reports.filter((report) => report.routeId === route.id);
    const latest = routeReports[0];
    return {
      ...route,
      latestLevel: latest ? latest.level : null,
      latestReportAt: latest ? latest.createdAt : null,
      reportCount: routeReports.length,
    };
  });
}
