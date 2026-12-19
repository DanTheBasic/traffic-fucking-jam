"use client";

import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { CONGESTION_LEVELS, LEVEL_LABELS } from "@/lib/types";
import type { CongestionLevel, RouteStatus, TrafficReport } from "@/lib/types";

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("th-TH", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function HomePage() {
  const [routes, setRoutes] = useState<RouteStatus[]>([]);
  const [reports, setReports] = useState<TrafficReport[]>([]);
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
      const [routesRes, reportsRes] = await Promise.all([
        fetch("/api/routes"),
        fetch("/api/reports"),
      ]);
      if (!routesRes.ok || !reportsRes.ok) {
        throw new Error("โหลดข้อมูลจาก API ไม่สำเร็จ");
      }

      const routesJson = (await routesRes.json()) as { data: RouteStatus[] };
      const reportsJson = (await reportsRes.json()) as { data: TrafficReport[] };

      setRoutes(routesJson.data);
      setReports(reportsJson.data);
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

  return (
    <main className="page">
      <header className="page-header">
        <h1>🚦 Traffic Jams</h1>
        <p>ระบบรายงานสถานะรถติดสำหรับนักเรียน</p>
      </header>

      {loading && <p className="status-text">กำลังโหลดข้อมูล...</p>}
      {error && <p className="status-error">{error}</p>}

      {!loading && !error && (
        <>
          <h2 className="section-title">สถานะเส้นทางล่าสุด</h2>
          <div className="grid">
            {routes.map((route) => (
              <article className="card" key={route.id}>
                <h3>{route.name}</h3>
                <p>{route.description}</p>
                <div className="card-meta">
                  <span
                    className={`badge badge-${route.latestLevel ?? "none"}`}
                  >
                    {route.latestLevel ? LEVEL_LABELS[route.latestLevel] : "ยังไม่มีรายงาน"}
                  </span>
                  {route.latestReportAt && (
                    <> · {formatTime(route.latestReportAt)} น.</>
                  )}
                </div>
              </article>
            ))}
          </div>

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

          <h2 className="section-title">รายงานสถานะรถติด</h2>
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
              ชื่อผู้รายงาน
              <input
                type="text"
                value={reportedBy}
                onChange={(event) => setReportedBy(event.target.value)}
                placeholder="เช่น พีค"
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
