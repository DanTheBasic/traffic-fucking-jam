"use client";

import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { CONGESTION_LEVELS, LEVEL_LABELS } from "@/shared/types";
import type {
  CongestionLevel,
  RouteStatus,
  TrafficReport,
  TravelTimeData,
} from "@/shared/types";

const LEVEL_ORDER: CongestionLevel[] = ["free", "slow", "jam", "very_jam"];

function worstLevel(levels: CongestionLevel[]): CongestionLevel | null {
  if (levels.length === 0) return null;
  return levels.reduce((worst, level) =>
    LEVEL_ORDER.indexOf(level) > LEVEL_ORDER.indexOf(worst) ? level : worst,
  );
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("th-TH", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDateTime(iso: string): string {
  return `${new Date(iso).toLocaleString("th-TH", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  })} น.`;
}

function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("th-TH", {
    day: "numeric",
    month: "short",
  });
}

export default function HomePage() {
  const [routes, setRoutes] = useState<RouteStatus[]>([]);
  const [reports, setReports] = useState<TrafficReport[]>([]);
  const [travel, setTravel] = useState<TravelTimeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // state ของฟอร์มรายงานรถติด
  const [routeId, setRouteId] = useState("");
  const [level, setLevel] = useState<CongestionLevel>("jam");
  const [reportedBy, setReportedBy] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const loadData = useCallback(async () => {
    try {
      const [routesRes, reportsRes, travelRes] = await Promise.all([
        fetch("/api/routes"),
        fetch("/api/reports"),
        fetch("/api/travel-times"),
      ]);
      if (!routesRes.ok || !reportsRes.ok || !travelRes.ok) {
        throw new Error("โหลดข้อมูลจาก API ไม่สำเร็จ");
      }

      const routesJson = (await routesRes.json()) as { data: RouteStatus[] };
      const reportsJson = (await reportsRes.json()) as { data: TrafficReport[] };
      const travelJson = (await travelRes.json()) as { data: TravelTimeData };

      setRoutes(routesJson.data);
      setReports(reportsJson.data);
      setTravel(travelJson.data);
      setRouteId((prev) => prev || routesJson.data[0]?.id || "");
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาดในการโหลดข้อมูล");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ routeId, level, reportedBy, note }),
      });
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error ?? "ส่งรายงานไม่สำเร็จ");
      }

      setReportedBy("");
      setNote("");
      await loadData();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "ส่งรายงานไม่สำเร็จ");
    } finally {
      setSubmitting(false);
    }
  }

  const routeNameById = new Map(routes.map((route) => [route.id, route.name]));

  const reportedLevels = routes
    .map((route) => route.latestLevel)
    .filter((value): value is CongestionLevel => value !== null);
  const reportStatus = worstLevel(reportedLevels);
  const overallLevel = reportStatus ?? travel?.summary.level ?? null;
  const latestReport = reports[0];
  const maxDailyAvg = Math.max(...(travel?.daily.map((day) => day.avgMinutes) ?? [1]));

  return (
    <main className="page">
      <header className="page-header">
        <div>
          <h1>🚦 Traffic Jams</h1>
          <p>ระบบรายงานสถานะจราจรสำหรับบุคลากรในโรงเรียน</p>
        </div>
        <a className="design-link" href="/design" target="_blank" rel="noopener">
          🎨 ดูต้นแบบดีไซน์
        </a>
      </header>

      {loading && <p className="status-text">กำลังโหลดข้อมูล...</p>}
      {error && <p className="status-error">{error}</p>}

      {!loading && !error && (
        <>
          <section className={`overall overall-${overallLevel ?? "none"}`}>
            <div>
              <span className="overall-label">สถานะจราจรโดยรวม</span>
              <strong className="overall-level">
                {overallLevel ? LEVEL_LABELS[overallLevel] : "ยังไม่มีข้อมูล"}
              </strong>
              <p className="overall-note">
                {reportStatus
                  ? "อ้างอิงจากรายงานล่าสุดของบุคลากร"
                  : "อ้างอิงจากข้อมูลเวลาเดินทาง"}
                {latestReport && ` · อัปเดตล่าสุด ${formatDateTime(latestReport.createdAt)}`}
              </p>
            </div>
            <span className="overall-icon" aria-hidden="true">
              {overallLevel === "very_jam"
                ? "🔴"
                : overallLevel === "jam"
                  ? "🟠"
                  : overallLevel === "slow"
                    ? "🟡"
                    : overallLevel === "free"
                      ? "🟢"
                      : "⚪"}
            </span>
          </section>

          <h2 className="section-title">สถานะเส้นทางล่าสุด</h2>
          <div className="grid">
            {routes.map((route) => (
              <article className="card" key={route.id}>
                <h3>{route.name}</h3>
                <p>{route.description}</p>
                <div className="card-meta">
                  <span className={`badge badge-${route.latestLevel ?? "none"}`}>
                    {route.latestLevel ? LEVEL_LABELS[route.latestLevel] : "ยังไม่มีรายงาน"}
                  </span>
                  {route.latestReportAt && <> · {formatTime(route.latestReportAt)} น.</>}
                </div>
              </article>
            ))}
          </div>

          {travel && (
            <>
              <h2 className="section-title">ภาพรวมเวลาเดินทาง</h2>
              <div className="stats-row">
                <div className="card stat">
                  <span className="stat-label">เวลาเดินทางเฉลี่ย</span>
                  <span className="stat-value">{travel.summary.avgMinutes} นาที</span>
                  <span className={`badge badge-${travel.summary.level}`}>
                    {LEVEL_LABELS[travel.summary.level]}
                  </span>
                </div>
                <div className="card stat">
                  <span className="stat-label">เร็วที่สุด</span>
                  <span className="stat-value">{travel.summary.minMinutes} นาที</span>
                </div>
                <div className="card stat">
                  <span className="stat-label">ช้าที่สุด</span>
                  <span className="stat-value">{travel.summary.maxMinutes} นาที</span>
                </div>
                <div className="card stat">
                  <span className="stat-label">จำนวนเที่ยวที่บันทึก</span>
                  <span className="stat-value">{travel.summary.totalTrips} เที่ยว</span>
                </div>
              </div>

              <div className="card chart">
                <h3>เวลาเดินทางเฉลี่ยรายวัน</h3>
                {travel.daily.map((day) => (
                  <div className="chart-row" key={day.date}>
                    <span className="chart-label">{formatDate(day.date)}</span>
                    <div className="chart-track">
                      <div
                        className={`chart-fill fill-${day.level}`}
                        style={{ width: `${Math.max(6, (day.avgMinutes / maxDailyAvg) * 100)}%` }}
                      />
                    </div>
                    <span className="chart-value">{day.avgMinutes} น.</span>
                  </div>
                ))}
                <p className="chart-note">
                  เกณฑ์จากเวลาเดินทาง: ≤ 8 นาที = โล่ง · 9–12 นาที = ช้า · 13–16 นาที = ติด ·
                  ≥ 17 นาที = ติดมาก
                </p>
              </div>

              <details className="card table-card">
                <summary>ดูข้อมูลเวลาเดินทางทั้งหมด ({travel.records.length} รายการ)</summary>
                <table>
                  <thead>
                    <tr>
                      <th>วันที่</th>
                      <th>ออกจากบ้าน</th>
                      <th>ถึงโรงเรียน</th>
                      <th>เวลาเดินทาง</th>
                      <th>สถานะ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {travel.records.map((record) => {
                      const recordLevel =
                        record.durationMinutes <= 8
                          ? "free"
                          : record.durationMinutes <= 12
                            ? "slow"
                            : record.durationMinutes <= 16
                              ? "jam"
                              : "very_jam";
                      return (
                        <tr key={record.id}>
                          <td>{formatDate(record.date)}</td>
                          <td>{record.leaveHome}</td>
                          <td>{record.arriveSchool}</td>
                          <td>{record.durationMinutes} นาที</td>
                          <td>
                            <span className={`badge badge-${recordLevel}`}>
                              {LEVEL_LABELS[recordLevel as CongestionLevel]}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </details>
            </>
          )}

          <h2 className="section-title">รายงานล่าสุด</h2>
          <ul className="report-list">
            {reports.slice(0, 8).map((report) => (
              <li className="card report-item" key={report.id}>
                <span className={`badge badge-${report.level}`}>
                  {LEVEL_LABELS[report.level]}
                </span>
                <strong>{routeNameById.get(report.routeId) ?? report.routeId}</strong>
                <span className="who">
                  โดย {report.reportedBy} · {formatTime(report.createdAt)} น.
                </span>
                {report.note && <p className="note">{report.note}</p>}
              </li>
            ))}
          </ul>

          <h2 className="section-title">รายงานสถานะจราจร</h2>
          <form className="card form" onSubmit={handleSubmit}>
            <label>
              เส้นทาง
              <select
                value={routeId}
                onChange={(event) => setRouteId(event.target.value)}
                required
              >
                {routes.map((route) => (
                  <option key={route.id} value={route.id}>
                    {route.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              ระดับความติด
              <select
                value={level}
                onChange={(event) => setLevel(event.target.value as CongestionLevel)}
              >
                {CONGESTION_LEVELS.map((value) => (
                  <option key={value} value={value}>
                    {LEVEL_LABELS[value]}
                  </option>
                ))}
              </select>
            </label>

            <label>
              ชื่อผู้รายงาน (บุคลากร)
              <input
                type="text"
                value={reportedBy}
                onChange={(event) => setReportedBy(event.target.value)}
                placeholder="เช่น ครูสมชาย"
                maxLength={50}
                required
              />
            </label>

            <label className="wide">
              หมายเหตุ (ไม่บังคับ)
              <input
                type="text"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="เช่น รถติดยาวหน้าปากซอย"
                maxLength={200}
              />
            </label>

            <div className="wide">
              <button type="submit" disabled={submitting}>
                {submitting ? "กำลังส่ง..." : "ส่งรายงาน"}
              </button>
              {formError && <p className="status-error">{formError}</p>}
            </div>
          </form>
        </>
      )}
    </main>
  );
}
