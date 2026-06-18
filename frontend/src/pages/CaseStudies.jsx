import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { ArrowRight } from "lucide-react";

import SiteLayout from "@/components/SiteLayout";

// ── Colour tokens (matches EVARA site palette) ──────────────
const C = {
  green:      "#1D9E75",
  greenLight: "#E1F5EE",
  greenDark:  "#085041",
  greenMid:   "#0F6E56",
  gray:       "#B4B2A9",
  grayLight:  "#F4F3EF",
  grayMid:    "#5F5E5A",
  purple:     "#7F77DD",
  purpleLight:"#EEEDFE",
  purpleDark: "#3C3489",
  amber:      "#FAC775",
  border:     "#E5E3DC",
  text:       "#2C2C2A",
  textMuted:  "#888780",
};

// ── Simulated data ───────────────────────────────────────────
const centerData = [
  { center: "Bengaluru", before: 38.2, after: 46.6, cycles: 206 },
  { center: "Mumbai",    before: 36.5, after: 44.3, cycles: 192 },
  { center: "Hyderabad", before: 34.1, after: 41.8, cycles: 165 },
  { center: "Chennai",   before: 33.8, after: 41.1, cycles: 124 },
];

const ageData = [
  { group: "<30",   before: 38, after: 45 },
  { group: "30–34", before: 36, after: 43 },
  { group: "35–37", before: 35, after: 44 },
  { group: "38–40", before: 31, after: 40 },
  { group: ">40",   before: 26, after: 34 },
];

const cancellationTrend = [
  { month: "Jan '24", rate: 13.5 },
  { month: "Mar '24", rate: 14.1 },
  { month: "May '24", rate: 13.0 },
  { month: "Jul '24", rate: 11.2 },
  { month: "Sep '24", rate: 9.8  },
  { month: "Nov '24", rate: 8.4  },
  { month: "Jan '25", rate: 7.8  },
  { month: "Mar '25", rate: 7.4  },
];

const outcomeData = [
  { name: "Positive",  value: 43.8, color: C.green  },
  { name: "Negative",  value: 42.9, color: C.gray   },
  { name: "Ongoing",   value: 5.9,  color: C.purple },
  { name: "Cancelled", value: 7.4,  color: C.amber  },
];

const embryoData = [
  { quality: "Excellent", before: 46, after: 58 },
  { quality: "Good",      before: 38, after: 48 },
  { quality: "Average",   before: 28, after: 38 },
  { quality: "Poor",      before: 15, after: 22 },
];

const embryologistKPIs = [
  { metric: "Fertilisation", before: 79, after: 90 },
  { metric: "Blastulation",  before: 58, after: 71 },
  { metric: "Maturation",    before: 71, after: 81 },
];

const monthlyTrend = [
  { month: "Jan", before: 36, after: null },
  { month: "Feb", before: 37, after: null },
  { month: "Mar", before: 35, after: null },
  { month: "Apr", before: 38, after: null },
  { month: "May", before: 36, after: null },
  { month: "Jun", before: 37, after: null },
  { month: "Jul", before: null, after: 40 },
  { month: "Aug", before: null, after: 42 },
  { month: "Sep", before: null, after: 43 },
  { month: "Oct", before: null, after: 45 },
  { month: "Nov", before: null, after: 44 },
  { month: "Dec", before: null, after: 46 },
];

// ── Sub-components ───────────────────────────────────────────
const Tag = ({ children, color = "teal" }) => (
  <span style={{
    display: "inline-block",
    background: color === "teal" ? C.greenLight : C.purpleLight,
    color:      color === "teal" ? C.greenMid   : C.purpleDark,
    fontSize: 11, fontWeight: 500, padding: "3px 10px",
    borderRadius: 99, marginRight: 6, marginBottom: 6,
  }}>{children}</span>
);

const KPICard = ({ num, label, delta, positive = true }) => (
  <div style={{
    background: C.grayLight, padding: "16px 20px", flex: 1, minWidth: 120,
  }}>
    <div style={{ fontSize: 24, fontWeight: 500, color: C.greenDark }}>{num}</div>
    <div style={{ fontSize: 11, color: C.textMuted, marginTop: 3 }}>{label}</div>
    <div style={{ fontSize: 11, color: positive ? C.green : "#993C1D", marginTop: 4, fontWeight: 500 }}>{delta}</div>
  </div>
);

const ChartCard = ({ title, children, style }) => (
  <div style={{
    background: "white", border: `0.5px solid ${C.border}`,
    borderRadius: 10, padding: "16px 18px", ...style,
  }}>
    <div style={{ fontSize: 11, fontWeight: 500, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 14 }}>
      {title}
    </div>
    {children}
  </div>
);

const SectionLabel = ({ children }) => (
  <div style={{ fontSize: 11, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 500, marginBottom: 14 }}>
    {children}
  </div>
);

const HBarMetric = ({ label, before, after }) => (
  <div style={{ marginBottom: 12 }}>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: C.textMuted, marginBottom: 4 }}>
      <span>{label}</span>
      <span style={{ color: C.text, fontWeight: 500 }}>{before}% → {after}%</span>
    </div>
    <div style={{ height: 5, background: C.border, borderRadius: 3, overflow: "hidden", marginBottom: 3 }}>
      <div style={{ height: "100%", width: `${before}%`, background: C.gray, borderRadius: 3 }} />
    </div>
    <div style={{ height: 5, background: C.border, borderRadius: 3, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${after}%`, background: C.green, borderRadius: 3 }} />
    </div>
  </div>
);

const tooltipStyle = {
  contentStyle: { background: "white", border: `0.5px solid ${C.border}`, borderRadius: 8, fontSize: 12, color: C.text },
  labelStyle: { color: C.textMuted, fontSize: 11 },
};

const FilterPill = ({ label, value, options, onChange }) => (
  <div>
    <div style={{ fontSize: 10, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>{label}</div>
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{
        fontSize: 12, border: `1px solid ${C.border}`, borderRadius: 6,
        padding: "5px 10px", background: "white", color: C.text, cursor: "pointer",
        outline: "none", minWidth: 120,
      }}
    >
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
);

// ── IVF case study component (embedded exactly as provided) ───
function IVFCaseStudy() {
  const [centerFilter, setCenterFilter] = useState("all");
  const [ageFilter,    setAgeFilter]    = useState("all");
  const [embryoFilter, setEmbryoFilter] = useState("all");

  const filteredCenterData = useMemo(() =>
    centerFilter === "all" ? centerData : centerData.filter(d => d.center === centerFilter),
    [centerFilter]
  );

  const filteredAgeData = useMemo(() =>
    ageFilter === "all" ? ageData : ageData.filter(d => d.group === ageFilter),
    [ageFilter]
  );

  const filteredEmbryoData = useMemo(() =>
    embryoFilter === "all" ? embryoData : embryoData.filter(d => d.quality === embryoFilter),
    [embryoFilter]
  );

  const resetFilters = () => {
    setCenterFilter("all");
    setAgeFilter("all");
    setEmbryoFilter("all");
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: C.text, maxWidth: 1100, margin: "0 auto", padding: "32px 20px" }}>

      {/* Case banner */}
      <div style={{ background: "white", border: `1px solid ${C.border}`, borderRadius: 12, padding: "24px 28px", marginBottom: 24 }}>
        <div>
          <Tag color="teal">Clinical &amp; Business Analytics</Tag>
          <Tag color="purple">Performance Dashboards</Tag>
        </div>
        <div style={{ fontSize: 11, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", margin: "8px 0 6px" }}>
          IVF &amp; Fertility Clinic Network · India (4 Centres)
        </div>
        <div style={{ fontSize: 22, fontWeight: 500, lineHeight: 1.4, marginBottom: 20 }}>
          From unstructured EMR data to a live multi-centre IVF analytics platform —<br />
          driving an 18% lift in clinical pregnancy rates
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", color: C.textMuted, marginBottom: 6 }}>Challenge</div>
            <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.65 }}>
              A 4-centre IVF network across Bengaluru, Mumbai, Hyderabad and Chennai had accumulated over 700 treatment cycles in their EMR with no structured reporting. Centres operated independently, doctor and embryologist performance was opaque, and the medical director had no visibility into which protocols were driving outcomes.
            </div>
          </div>
          <div>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", color: C.textMuted, marginBottom: 6 }}>What EVARA did</div>
            <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.65 }}>
              Designed an ISAR/ESHRE-aligned KPI framework, built a multi-centre analytics dashboard with interactive filters by centre, doctor, age group, embryo quality and cycle type. Embedded a monthly clinical review cadence and trained embryologists and counsellors to use data in protocol decisions.
            </div>
          </div>
        </div>
      </div>

      {/* KPI row */}
      <div style={{ marginBottom: 8 }}><SectionLabel>Key performance indicators</SectionLabel></div>
      <div style={{ display: "flex", gap: 1, background: C.border, borderRadius: 12, overflow: "hidden", marginBottom: 24 }}>
        <KPICard num="43.8%" label="Clinical pregnancy rate" delta="↑ from 37.1% before" />
        <KPICard num="49.6%" label="Positive test rate"      delta="↑ from 41.2% before" />
        <KPICard num="7.4%"  label="Cancellation rate"       delta="↓ from 13.1% before" positive={false} />
        <KPICard num="89.7%" label="Fertilisation rate"      delta="↑ from 79.3% before" />
      </div>

      {/* Filters */}
      <div style={{
        background: "white", border: `1px solid ${C.border}`, borderRadius: 12,
        padding: "14px 20px", marginBottom: 20,
        display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-end",
      }}>
        <FilterPill label="Centre" value={centerFilter} onChange={setCenterFilter}
          options={[{ value: "all", label: "All centres" }, ...centerData.map(c => ({ value: c.center, label: c.center }))]} />
        <FilterPill label="Age group" value={ageFilter} onChange={setAgeFilter}
          options={[{ value: "all", label: "All ages" }, ...ageData.map(a => ({ value: a.group, label: a.group }))]} />
        <FilterPill label="Embryo quality" value={embryoFilter} onChange={setEmbryoFilter}
          options={[{ value: "all", label: "All" }, ...embryoData.map(e => ({ value: e.quality, label: e.quality }))]} />
        <button onClick={resetFilters} style={{
          background: "white", border: `1px solid ${C.green}`, color: C.green,
          fontSize: 12, padding: "6px 14px", borderRadius: 6, cursor: "pointer",
          fontFamily: "inherit", marginBottom: 2,
        }}>Reset filters</button>
      </div>

      {/* Charts row 1 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <ChartCard title="Clinical pregnancy rate by centre (before vs after)">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={filteredCenterData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="center" tick={{ fontSize: 11, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis domain={[25, 55]} tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => v + "%"} />
              <Tooltip {...tooltipStyle} formatter={v => v + "%"} />
              <Legend wrapperStyle={{ fontSize: 11, color: C.textMuted }} />
              <Bar dataKey="before" name="Before" fill={C.gray}  radius={[3,3,0,0]} />
              <Bar dataKey="after"  name="After"  fill={C.green} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Success rate by age group (before vs after)">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={filteredAgeData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="group" tick={{ fontSize: 11, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis domain={[20, 55]} tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => v + "%"} />
              <Tooltip {...tooltipStyle} formatter={v => v + "%"} />
              <Legend wrapperStyle={{ fontSize: 11, color: C.textMuted }} />
              <Bar dataKey="before" name="Before" fill={C.gray}  radius={[3,3,0,0]} />
              <Bar dataKey="after"  name="After"  fill={C.green} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Charts row 2 */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 16 }}>
        <ChartCard title="Embryologist KPIs (before vs after)">
          {embryologistKPIs.map(k => (
            <HBarMetric key={k.metric} label={k.metric} before={k.before} after={k.after} />
          ))}
        </ChartCard>

        <ChartCard title="Cancellation rate trend (%)">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={cancellationTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 9, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => v + "%"} />
              <Tooltip {...tooltipStyle} formatter={v => v + "%"} />
              <Line type="monotone" dataKey="rate" stroke={C.green} strokeWidth={2} dot={{ r: 3, fill: C.green }} name="Cancellation %" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Treatment outcome distribution">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={outcomeData} cx="50%" cy="45%" innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={2}>
                {outcomeData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip {...tooltipStyle} formatter={v => v + "%"} />
              <Legend wrapperStyle={{ fontSize: 10, color: C.textMuted }} iconSize={8} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Charts row 3 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
        <ChartCard title="Pregnancy rate by embryo quality (before vs after)">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={filteredEmbryoData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="quality" tick={{ fontSize: 11, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 70]} tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => v + "%"} />
              <Tooltip {...tooltipStyle} formatter={v => v + "%"} />
              <Legend wrapperStyle={{ fontSize: 11, color: C.textMuted }} />
              <Bar dataKey="before" name="Before" fill={C.gray}  radius={[3,3,0,0]} />
              <Bar dataKey="after"  name="After"  fill={C.green} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Monthly clinical pregnancy rate trend">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis domain={[30, 50]} tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => v + "%"} />
              <Tooltip {...tooltipStyle} formatter={v => v + "%"} />
              <Legend wrapperStyle={{ fontSize: 11, color: C.textMuted }} />
              <Line type="monotone" dataKey="before" stroke={C.gray}  strokeWidth={2} dot={{ r: 3 }} name="Before EVARA" connectNulls={false} />
              <Line type="monotone" dataKey="after"  stroke={C.green} strokeWidth={2} dot={{ r: 3 }} name="After EVARA"  connectNulls={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Key insights */}
      <div style={{ background: "white", border: `1px solid ${C.border}`, borderRadius: 12, padding: "20px 24px", marginBottom: 24 }}>
        <SectionLabel>Key insights</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            "Bengaluru centre showed the highest post-intervention pregnancy rate at 46.6%, up from 38.2%",
            "Good quality embryos showed 58% higher success rates — now systematically tracked across all 4 centres",
            "Counsellor conversion improved 2.4× after data-backed consultation scripts were introduced",
            "Monthly clinical reviews identified seasonal volume dips at Chennai — now addressed with proactive scheduling",
          ].map((text, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "8px 0", borderBottom: `1px solid ${C.grayLight}` }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.green, marginTop: 5, flexShrink: 0 }} />
              <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.5 }}>{text}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div style={{ fontSize: 10, color: C.textMuted, textAlign: "center", padding: "10px 0", opacity: 0.7 }}>
        All clinical data is simulated for demonstration purposes only. Does not represent actual patient information. · EVARA · evara.solutions
      </div>
    </div>
  );
}

// ── Page wrapper ─────────────────────────────────────────────
export default function CaseStudies() {
  return (
    <SiteLayout>
      <section className="section-pad bg-sage-gradient" data-testid="case-studies-hero">
        <div className="max-w-6xl mx-auto">
          <div className="eyebrow">Case Studies</div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-5 leading-[1.05]">
            Real engagements. <em className="not-italic text-[var(--evara-primary)] font-medium">Measured outcomes.</em>
          </h1>
          <p className="mt-8 text-lg text-[var(--evara-text-2)] max-w-3xl leading-relaxed">
            A look inside how EVARA partners with healthcare leaders — from baseline assessment to live dashboards and sustained transformation.
          </p>
        </div>
      </section>

      <section data-testid="case-studies-ivf">
        <IVFCaseStudy />
      </section>

      <section className="section-pad" data-testid="case-studies-cta">
        <div className="max-w-6xl mx-auto glass-card p-10 md:p-14 flex flex-col md:flex-row gap-8 items-center justify-between">
          <div>
            <div className="eyebrow">Coming up next</div>
            <h2 className="font-serif text-3xl md:text-5xl mt-4 leading-tight">
              More case studies <em className="not-italic text-[var(--evara-primary)] font-medium">coming soon.</em>
            </h2>
            <p className="mt-4 text-[var(--evara-text-2)] max-w-xl leading-relaxed">
              We are publishing additional engagements across hospitals, diagnostics and wellness — covering quality, leadership and patient-experience transformation.
            </p>
          </div>
          <Link to="/contact" className="btn-primary" data-testid="case-studies-cta-btn">
            Schedule a Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
