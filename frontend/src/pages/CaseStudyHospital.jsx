import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { ArrowLeft, ArrowRight } from "lucide-react";

import SiteLayout from "@/components/SiteLayout";

const C = {
  green:      "#3DDC97",
  greenLight: "#113426",
  greenDark:  "#A7F3D0",
  greenMid:   "#6EE7B7",
  coral:      "#FF8A5C",
  coralLight: "#3A2018",
  coralDark:  "#FFC0A6",
  gray:       "#4E635A",
  grayLight:  "#12251D",
  grayMid:    "#9FB4A8",
  border:     "#1E332A",
  text:       "#ECF5EF",
  textMuted:  "#8FA69A",
};

const waitTimeData = [
  { touchpoint: "Registration", before: 22, after: 5  },
  { touchpoint: "Triage",       before: 14, after: 8  },
  { touchpoint: "Consultation", before: 24, after: 18 },
  { touchpoint: "Pharmacy",     before: 8,  after: 5  },
  { touchpoint: "Discharge",    before: 6,  after: 4  },
];

const satisfactionData = [
  { dept: "OPD",       before: 52, after: 78 },
  { dept: "ER",        before: 49, after: 74 },
  { dept: "IPD",       before: 61, after: 83 },
  { dept: "Pharmacy",  before: 58, after: 77 },
  { dept: "Discharge", before: 44, after: 72 },
];

const complaintTrend = [
  { week: "Wk 1",  complaints: 21 }, { week: "Wk 2",  complaints: 23 },
  { week: "Wk 3",  complaints: 20 }, { week: "Wk 4",  complaints: 18 },
  { week: "Wk 6",  complaints: 15 }, { week: "Wk 8",  complaints: 12 },
  { week: "Wk 10", complaints: 9  }, { week: "Wk 12", complaints: 8  },
];

const ratingTrend = [
  { month: "Jan", rating: 4.1 }, { month: "Feb", rating: 4.0 },
  { month: "Mar", rating: 4.2 }, { month: "Apr", rating: 4.3 },
  { month: "May", rating: 4.5 }, { month: "Jun", rating: 4.6 },
];

const processMetrics = [
  { label: "On-time consultations",  before: 31, after: 74 },
  { label: "First-visit resolution", before: 48, after: 71 },
  { label: "Discharge TAT ≤2hr",     before: 29, after: 68 },
  { label: "Staff SOP compliance",   before: 40, after: 89 },
];

const monthlyWaitTrend = [
  { month: "Jan", wait: 74 }, { month: "Feb", wait: 72 },
  { month: "Mar", wait: 68 }, { month: "Apr", wait: 61 },
  { month: "May", wait: 54 }, { month: "Jun", wait: 46 },
];

const Tag = ({ children, color = "teal" }) => (
  <span style={{
    display: "inline-block",
    background: color === "teal" ? C.greenLight : C.coralLight,
    color:      color === "teal" ? C.greenMid   : C.coralDark,
    fontSize: 11, fontWeight: 500, padding: "3px 10px",
    borderRadius: 99, marginRight: 6, marginBottom: 6,
  }}>{children}</span>
);

const KPICard = ({ num, label, delta, positive = true }) => (
  <div style={{ background: C.grayLight, padding: "16px 20px", flex: 1, minWidth: 120 }}>
    <div style={{ fontSize: 24, fontWeight: 500, color: C.greenDark }}>{num}</div>
    <div style={{ fontSize: 11, color: C.textMuted, marginTop: 3 }}>{label}</div>
    <div style={{ fontSize: 11, color: positive ? C.green : "#993C1D", marginTop: 4, fontWeight: 500 }}>{delta}</div>
  </div>
);

const ChartCard = ({ title, children, style }) => (
  <div style={{ background: "#0C211A", border: `0.5px solid ${C.border}`, borderRadius: 10, padding: "16px 18px", ...style }}>
    <div style={{ fontSize: 11, fontWeight: 500, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 14 }}>{title}</div>
    {children}
  </div>
);

const SectionLabel = ({ children }) => (
  <div style={{ fontSize: 11, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 500, marginBottom: 14 }}>{children}</div>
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

const FilterPill = ({ label, value, options, onChange }) => (
  <div>
    <div style={{ fontSize: 10, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>{label}</div>
    <select value={value} onChange={e => onChange(e.target.value)}
      style={{ fontSize: 12, border: `1px solid ${C.border}`, borderRadius: 6, padding: "5px 10px", background: "#0C211A", color: C.text, cursor: "pointer", outline: "none", minWidth: 130 }}>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
);

const tooltipStyle = {
  contentStyle: { background: "#0C211A", border: `0.5px solid ${C.border}`, borderRadius: 8, fontSize: 12, color: C.text },
  labelStyle: { color: C.textMuted, fontSize: 11 },
};

function HospitalCaseStudy() {
  const [deptFilter,  setDeptFilter]  = useState("all");
  const [touchFilter, setTouchFilter] = useState("all");

  const filteredWaitData         = useMemo(() => touchFilter === "all" ? waitTimeData : waitTimeData.filter(d => d.touchpoint === touchFilter), [touchFilter]);
  const filteredSatisfactionData = useMemo(() => deptFilter  === "all" ? satisfactionData : satisfactionData.filter(d => d.dept === deptFilter), [deptFilter]);

  const resetFilters = () => { setDeptFilter("all"); setTouchFilter("all"); };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: C.text, maxWidth: 1100, margin: "0 auto", padding: "32px 20px" }}>
      <div style={{ background: "#0C211A", border: `1px solid ${C.border}`, borderRadius: 12, padding: "24px 28px", marginBottom: 24 }}>
        <div>
          <Tag color="teal">Healthcare Transformation</Tag>
          <Tag color="coral">Patient Experience</Tag>
        </div>
        <div style={{ fontSize: 11, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", margin: "8px 0 6px" }}>Multispecialty Hospital · Bengaluru · 350 beds</div>
        <div style={{ fontSize: 22, fontWeight: 500, lineHeight: 1.4, marginBottom: 20 }}>
          Cutting OPD wait times by 38% and rebuilding patient trust<br />
          at a 350-bed multispecialty hospital
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", color: C.textMuted, marginBottom: 6 }}>Challenge</div>
            <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.65 }}>
              Average OPD wait times had reached 74 minutes across registration, triage and consultation, well above the 45-minute benchmark. Patient complaints were rising sharply, Google ratings had slipped to 4.1, and the operations team had no real-time visibility into where bottlenecks were forming.
            </div>
          </div>
          <div>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", color: C.textMuted, marginBottom: 6 }}>What EVARA did</div>
            <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.65 }}>
              Conducted a full patient journey audit across OPD, ER and discharge. Redesigned token sequencing, introduced triage-based prioritisation, trained frontline staff on service recovery protocols, and installed a real-time queue dashboard for the duty manager. Change management workshops embedded new behaviours within 6 weeks.
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: 8 }}><SectionLabel>Key performance indicators</SectionLabel></div>
      <div style={{ display: "flex", gap: 1, background: C.border, borderRadius: 12, overflow: "hidden", marginBottom: 24 }}>
        <KPICard num="46 min" label="Avg OPD wait time"    delta="↓ from 74 min before" positive={false} />
        <KPICard num="4.6 ★"  label="Google rating"        delta="↑ from 4.1 before" />
        <KPICard num="61%"    label="Drop in complaints"   delta="↓ 21/week to 8/week" positive={false} />
        <KPICard num="78%"    label="Patient satisfaction" delta="↑ from 54% before" />
      </div>

      <div style={{ background: "#0C211A", border: `1px solid ${C.border}`, borderRadius: 12, padding: "14px 20px", marginBottom: 20, display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-end" }}>
        <FilterPill label="Touchpoint" value={touchFilter} onChange={setTouchFilter}
          options={[{ value: "all", label: "All touchpoints" }, ...waitTimeData.map(d => ({ value: d.touchpoint, label: d.touchpoint }))]} />
        <FilterPill label="Department" value={deptFilter} onChange={setDeptFilter}
          options={[{ value: "all", label: "All departments" }, ...satisfactionData.map(d => ({ value: d.dept, label: d.dept }))]} />
        <button onClick={resetFilters} style={{ background: "#0C211A", border: `1px solid ${C.green}`, color: C.green, fontSize: 12, padding: "6px 14px", borderRadius: 6, cursor: "pointer", fontFamily: "inherit", marginBottom: 2 }}>Reset filters</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <ChartCard title="Average wait time by touchpoint (minutes)">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={filteredWaitData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="touchpoint" tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => v + " min"} />
              <Tooltip {...tooltipStyle} formatter={v => v + " min"} />
              <Legend wrapperStyle={{ fontSize: 11, color: C.textMuted }} />
              <Bar dataKey="before" name="Before" fill={C.gray}  radius={[3,3,0,0]} />
              <Bar dataKey="after"  name="After"  fill={C.green} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Patient satisfaction by department (%)">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={filteredSatisfactionData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="dept" tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis domain={[30, 100]} tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => v + "%"} />
              <Tooltip {...tooltipStyle} formatter={v => v + "%"} />
              <Legend wrapperStyle={{ fontSize: 11, color: C.textMuted }} />
              <Bar dataKey="before" name="Before" fill={C.gray}  radius={[3,3,0,0]} />
              <Bar dataKey="after"  name="After"  fill={C.green} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 16 }}>
        <ChartCard title="Process improvement metrics">
          {processMetrics.map(m => (<HBarMetric key={m.label} label={m.label} before={m.before} after={m.after} />))}
        </ChartCard>

        <ChartCard title="Weekly patient complaints trend">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={complaintTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 9, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => v + "/wk"} />
              <Tooltip {...tooltipStyle} formatter={v => v + " complaints/week"} />
              <Line type="monotone" dataKey="complaints" stroke={C.coral} strokeWidth={2} dot={{ r: 3, fill: C.coral }} name="Complaints" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Google rating trend (6 months)">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={ratingTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis domain={[3.8, 5.0]} tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} formatter={v => v + " ★"} />
              <Line type="monotone" dataKey="rating" stroke={C.green} strokeWidth={2} dot={{ r: 3, fill: C.green }} name="Rating" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Average OPD wait time reduction over 6 months (minutes)" style={{ marginBottom: 24 }}>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={monthlyWaitTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: C.textMuted }} axisLine={false} tickLine={false} />
            <YAxis domain={[40, 80]} tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => v + " min"} />
            <Tooltip {...tooltipStyle} formatter={v => v + " minutes"} />
            <Line type="monotone" dataKey="wait" stroke={C.green} strokeWidth={2.5} dot={{ r: 4, fill: C.green }} name="Avg wait time"
              label={{ position: "top", fontSize: 10, fill: C.textMuted, formatter: v => v + "m" }} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <div style={{ background: "#0C211A", border: `1px solid ${C.border}`, borderRadius: 12, padding: "20px 24px", marginBottom: 24 }}>
        <SectionLabel>Key insights</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            "Registration was the single biggest bottleneck, manual form-filling added 22 minutes. Digital pre-registration cut this to under 5 minutes",
            "Complaint volume dropped from 21 per week to 8 per week within 10 weeks of frontline service recovery training",
            "Real-time duty manager dashboard reduced peak-hour queue buildups by enabling live staff redeployment",
            "Google rating improvement from 4.1 to 4.6 drove a measurable uptick in new patient walk-ins in months 4 and 5",
          ].map((text, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "8px 0", borderBottom: `1px solid ${C.grayLight}` }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.green, marginTop: 5, flexShrink: 0 }} />
              <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.5 }}>{text}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ fontSize: 10, color: C.textMuted, textAlign: "center", padding: "10px 0", opacity: 0.7 }}>
        All data is simulated for demonstration purposes only. Does not represent actual patient or hospital information. · EVARA · evara.solutions
      </div>
    </div>
  );
}

export default function CaseStudyHospital() {
  return (
    <SiteLayout>
      <section className="section-pad bg-sage-gradient pb-12" data-testid="case-hospital-hero">
        <div className="max-w-6xl mx-auto">
          <Link to="/case-studies" className="hairline-link text-sm inline-flex items-center gap-2" data-testid="back-to-cases">
            <ArrowLeft size={14} /> Back to case studies
          </Link>
          <div className="eyebrow mt-6">Case Study · Hospital</div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-5 leading-[1.05]">
            350-bed multispecialty hospital. <em className="not-italic text-[var(--evara-primary)] font-medium">OPD wait times cut 38%.</em>
          </h1>
        </div>
      </section>

      <section><HospitalCaseStudy /></section>

      <section className="section-pad" data-testid="case-hospital-cta">
        <div className="max-w-6xl mx-auto glass-card p-10 md:p-14 flex flex-col md:flex-row gap-8 items-center justify-between">
          <div>
            <div className="eyebrow">Facing similar bottlenecks?</div>
            <h2 className="font-serif text-2xl md:text-4xl mt-4 leading-tight">
              Let’s map the right approach. <em className="not-italic text-[var(--evara-primary)] font-medium">for your hospital.</em>
            </h2>
          </div>
          <Link to="/contact" className="btn-primary" data-testid="case-hospital-cta-btn">
            Schedule a Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
