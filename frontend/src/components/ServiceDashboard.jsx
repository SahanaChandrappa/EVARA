import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { ArrowUpRight, ArrowDownRight, Maximize2, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { SERVICE_DASHBOARDS } from "@/data/dashboards";

const AXIS = "#7C948A";
const GRID = "#E4ECE7";

function KpiCell({ kpi, size = "sm" }) {
  const Arrow = kpi.trend === "down" ? ArrowDownRight : ArrowUpRight;
  const good = kpi.tone !== "bad";
  return (
    <div
      className={
        "rounded-xl border border-[var(--evara-border)] bg-white/80 " +
        (size === "lg" ? "p-4 md:p-5" : "p-3.5")
      }
      data-testid={`dashboard-kpi-${kpi.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
    >
      <div className="text-[10px] uppercase tracking-[0.16em] font-semibold text-[var(--evara-muted)] leading-tight">
        {kpi.label}
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <span
          className={
            "font-serif leading-none text-[var(--evara-primary)] " +
            (size === "lg" ? "text-2xl md:text-3xl" : "text-xl")
          }
        >
          {kpi.value}
        </span>
        {kpi.trend && (
          <span
            className={
              "inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-semibold " +
              (good ? "bg-[var(--evara-bg-mint)] text-[var(--evara-primary)]" : "bg-red-50 text-red-600")
            }
          >
            <Arrow size={11} />
          </span>
        )}
      </div>
    </div>
  );
}

function ChartBlock({ chart, height = 180 }) {
  if (!chart) return null;

  if (chart.type === "bar") {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={chart.data} margin={{ top: 8, right: 8, bottom: 4, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
          <XAxis
            dataKey={chart.data[0]?.name !== undefined ? "name" : "age"}
            tick={{ fill: AXIS, fontSize: 11 }}
            axisLine={{ stroke: GRID }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: AXIS, fontSize: 11 }}
            axisLine={{ stroke: GRID }}
            tickLine={false}
            domain={chart.max ? [0, chart.max] : undefined}
          />
          <Tooltip
            contentStyle={{
              border: "1px solid #E4ECE7",
              borderRadius: 10,
              fontSize: 12,
              boxShadow: "0 8px 24px -12px rgba(23,105,74,0.25)",
            }}
            cursor={{ fill: "rgba(23,105,74,0.06)" }}
          />
          {chart.series ? (
            <>
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 6 }} />
              {chart.series.map((s) => (
                <Bar key={s.key} dataKey={s.key} name={s.label} fill={s.color} radius={[6, 6, 0, 0]} />
              ))}
            </>
          ) : (
            <Bar dataKey={chart.seriesKey || "value"} fill={chart.color || "#17694A"} radius={[6, 6, 0, 0]} />
          )}
        </BarChart>
      </ResponsiveContainer>
    );
  }

  if (chart.type === "line") {
    const xKey = chart.data[0]?.m !== undefined ? "m" : chart.data[0]?.age !== undefined ? "age" : "name";
    return (
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={chart.data} margin={{ top: 8, right: 12, bottom: 4, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
          <XAxis dataKey={xKey} tick={{ fill: AXIS, fontSize: 11 }} axisLine={{ stroke: GRID }} tickLine={false} />
          <YAxis tick={{ fill: AXIS, fontSize: 11 }} axisLine={{ stroke: GRID }} tickLine={false} />
          <Tooltip
            contentStyle={{
              border: "1px solid #E4ECE7",
              borderRadius: 10,
              fontSize: 12,
              boxShadow: "0 8px 24px -12px rgba(23,105,74,0.25)",
            }}
          />
          <Line
            type="monotone"
            dataKey={chart.seriesKey || (chart.data[0]?.rate !== undefined ? "rate" : "value")}
            stroke={chart.color || "#17694A"}
            strokeWidth={2.5}
            dot={{ r: 3, strokeWidth: 2, fill: "#fff", stroke: chart.color || "#17694A" }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  if (chart.type === "area") {
    const xKey = chart.data[0]?.m !== undefined ? "m" : "name";
    return (
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={chart.data} margin={{ top: 8, right: 12, bottom: 4, left: -20 }}>
          <defs>
            {(chart.series || [{ key: "value", color: "#17694A" }]).map((s) => (
              <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={s.color} stopOpacity={0.35} />
                <stop offset="100%" stopColor={s.color} stopOpacity={0.02} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
          <XAxis dataKey={xKey} tick={{ fill: AXIS, fontSize: 11 }} axisLine={{ stroke: GRID }} tickLine={false} />
          <YAxis tick={{ fill: AXIS, fontSize: 11 }} axisLine={{ stroke: GRID }} tickLine={false} />
          <Tooltip
            contentStyle={{
              border: "1px solid #E4ECE7",
              borderRadius: 10,
              fontSize: 12,
              boxShadow: "0 8px 24px -12px rgba(23,105,74,0.25)",
            }}
          />
          {chart.series ? (
            <>
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 6 }} />
              {chart.series.map((s) => (
                <Area
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={s.label}
                  stroke={s.color}
                  strokeWidth={2}
                  fill={`url(#grad-${s.key})`}
                />
              ))}
            </>
          ) : (
            <Area
              type="monotone"
              dataKey="value"
              stroke={chart.color || "#17694A"}
              strokeWidth={2}
              fill={`url(#grad-value)`}
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    );
  }

  return null;
}

/* -------- Inline preview (inside service panel) -------- */
export function ServiceDashboardPreview({ serviceKey, serviceTitle, onOpen }) {
  const d = SERVICE_DASHBOARDS[serviceKey];
  if (!d) return null;
  const topKpis = d.kpis.slice(0, 3);

  return (
    <div
      className="mt-2 rounded-2xl border border-[var(--evara-border)] bg-[var(--evara-bg-soft)] p-5"
      data-testid={`dashboard-preview-${serviceKey}`}
    >
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-2">
            <span className="eyebrow">Sample dashboard</span>
            <span className="inline-flex items-center rounded-full bg-white border border-[var(--evara-border)] px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] font-semibold text-[var(--evara-muted)]">
              Illustrative
            </span>
          </div>
          <div className="font-serif text-lg mt-1 text-[var(--evara-primary)] leading-snug">
            {d.title}
          </div>
        </div>
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--evara-primary)] hover:underline"
          data-testid={`dashboard-open-${serviceKey}`}
        >
          <Maximize2 size={13} /> View sample dashboard
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2.5 mt-4">
        {topKpis.map((k) => (
          <KpiCell key={k.label} kpi={k} />
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-white border border-[var(--evara-border)] p-3">
        <div className="text-[10px] uppercase tracking-[0.16em] font-semibold text-[var(--evara-muted)] mb-1 px-1">
          {d.chart.caption}
        </div>
        <ChartBlock chart={d.chart} height={170} />
      </div>
    </div>
  );
}

/* -------- Full modal dashboard -------- */
export function ServiceDashboardModal({ open, onOpenChange, serviceKey, serviceTitle }) {
  const d = SERVICE_DASHBOARDS[serviceKey];
  if (!d) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-5xl w-[95vw] max-h-[92vh] overflow-y-auto p-0 border-[var(--evara-border)] bg-white"
        data-testid={`dashboard-modal-${serviceKey}`}
      >
        <DialogHeader className="px-6 md:px-8 pt-6 pb-4 border-b border-[var(--evara-border)] bg-[var(--evara-bg-soft)] sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <span className="eyebrow">Sample dashboard</span>
            <span className="inline-flex items-center rounded-full bg-white border border-[var(--evara-border)] px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] font-semibold text-[var(--evara-muted)]">
              Illustrative
            </span>
          </div>
          <DialogTitle className="font-serif text-2xl md:text-3xl text-[var(--evara-primary)] leading-tight mt-1">
            {d.title}
          </DialogTitle>
          <DialogDescription className="text-sm text-[var(--evara-text-2)]">
            {d.subtitle} · Practice: {serviceTitle}
          </DialogDescription>
        </DialogHeader>

        <div className="p-6 md:p-8 space-y-6">
          {/* KPI row (all KPIs, larger) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {d.kpis.map((k) => (
              <KpiCell key={k.label} kpi={k} size="lg" />
            ))}
          </div>

          {/* Primary chart */}
          <div className="rounded-2xl border border-[var(--evara-border)] bg-white p-4 md:p-5">
            <div className="flex items-center justify-between mb-2">
              <div className="eyebrow">Primary view</div>
              <div className="text-xs text-[var(--evara-muted)]">Last 6 months</div>
            </div>
            <div className="text-sm text-[var(--evara-text-2)] mb-3">{d.chart.caption}</div>
            <ChartBlock chart={d.chart} height={280} />
          </div>

          {/* Secondary chart */}
          {d.secondaryChart && (
            <div className="rounded-2xl border border-[var(--evara-border)] bg-[var(--evara-bg-soft)] p-4 md:p-5">
              <div className="flex items-center justify-between mb-2">
                <div className="eyebrow">Secondary view</div>
                <div className="text-xs text-[var(--evara-muted)]">Sample data</div>
              </div>
              <div className="text-sm text-[var(--evara-text-2)] mb-3">{d.secondaryChart.caption}</div>
              <ChartBlock chart={d.secondaryChart} height={240} />
            </div>
          )}

          <div className="rounded-xl bg-[var(--evara-bg-mint)] border border-[rgba(23,105,74,0.15)] p-4 text-xs text-[var(--evara-text-2)] leading-relaxed">
            <span className="font-semibold text-[var(--evara-primary)]">Note:</span>{" "}
            This is a sample dashboard for illustration only. Actual EVARA engagements deliver decision-grade dashboards
            wired to your source systems, refreshed on your cadence, and reviewed alongside your leadership team.
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* -------- Combined helper: preview + own modal state -------- */
export default function ServiceDashboard({ serviceKey, serviceTitle }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ServiceDashboardPreview
        serviceKey={serviceKey}
        serviceTitle={serviceTitle}
        onOpen={() => setOpen(true)}
      />
      <ServiceDashboardModal
        open={open}
        onOpenChange={setOpen}
        serviceKey={serviceKey}
        serviceTitle={serviceTitle}
      />
    </>
  );
}
