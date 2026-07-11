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
  purple:     "#A79BFF",
  gray:       "#4E635A",
  grayLight:  "#12251D",
  border:     "#1E332A",
  text:       "#ECF5EF",
  textMuted:  "#8FA69A",
};

const capabilityData = [
  { skill: "Data Literacy",    before: 28, after: 81 },
  { skill: "Financial Acumen", before: 31, after: 78 },
  { skill: "Team Mgmt",        before: 44, after: 82 },
  { skill: "Decision Speed",   before: 35, after: 79 },
  { skill: "Reporting",        before: 22, after: 86 },
];

const kpiCoverageData = [
  { fn: "Clinical",   before: 18, after: 94 },
  { fn: "Operations", before: 24, after: 96 },
  { fn: "Commercial", before: 21, after: 91 },
  { fn: "Financial",  before: 15, after: 88 },
  { fn: "HR",         before: 12, after: 85 },
];

const adoptionTrend = [
  { week: "Wk 1", rate: 0 }, { week: "Wk 2", rate: 21 }, { week: "Wk 3", rate: 64 },
  { week: "Wk 4", rate: 100 }, { week: "Wk 6", rate: 100 }, { week: "Wk 8", rate: 100 },
  { week: "Wk 10", rate: 100 }, { week: "Wk 12", rate: 100 },
];

const performanceTrend = [
  { point: "Baseline", clinical: 2.1, ops: 1.8, commercial: 1.5 },
  { point: "Wk 2",     clinical: 2.4, ops: 2.2, commercial: 2.0 },
  { point: "Wk 4",     clinical: 3.1, ops: 2.9, commercial: 2.7 },
  { point: "Wk 6",     clinical: 3.6, ops: 3.4, commercial: 3.2 },
  { point: "Wk 8",     clinical: 4.0, ops: 3.9, commercial: 3.7 },
  { point: "Final",    clinical: 4.5, ops: 4.2, commercial: 4.0 },
];

const capabilityMetrics = [
  { label: "Data literacy",    before: 28, after: 81 },
  { label: "Financial acumen", before: 31, after: 78 },
  { label: "Team management",  before: 44, after: 82 },
  { label: "Decision speed",   before: 35, after: 79 },
];

const cityScores = [
  { city: "Bengaluru",  score: 88 }, { city: "Mumbai",     score: 86 },
  { city: "Delhi NCR",  score: 85 }, { city: "Hyderabad",  score: 84 },
  { city: "Chennai",    score: 83 }, { city: "Pune",       score: 82 },
  { city: "Kolkata",    score: 81 }, { city: "Ahmedabad",  score: 80 },
  { city: "Jaipur",     score: 79 }, { city: "Lucknow",    score: 78 },
  { city: "Bhopal",     score: 77 }, { city: "Chandigarh", score: 76 },
  { city: "Kochi",      score: 75 }, { city: "Indore",     score: 74 },
];

const Tag = ({ children, color = "coral" }) => {
  const map = {
    coral: { bg: C.coralLight, fg: C.coralDark },
    teal:  { bg: C.greenLight, fg: C.greenMid  },
  };
  return (
    <span style={{
      display: "inline-block",
      background: map[color].bg, color: map[color].fg,
      fontSize: 11, fontWeight: 500, padding: "3px 10px",
      borderRadius: 99, marginRight: 6, marginBottom: 6,
    }}>{children}</span>
  );
};

const KPICard = ({ num, label, delta }) => (
  <div style={{ background: C.grayLight, padding: "16px 20px", flex: 1, minWidth: 120 }}>
    <div style={{ fontSize: 24, fontWeight: 500, color: C.greenDark }}>{num}</div>
    <div style={{ fontSize: 11, color: C.textMuted, marginTop: 3 }}>{label}</div>
    <div style={{ fontSize: 11, color: C.green, marginTop: 4, fontWeight: 500 }}>{delta}</div>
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
      style={{ fontSize: 12, border: `1px solid ${C.border}`, borderRadius: 6, padding: "5px 10px", background: "#0C211A", color: C.text, cursor: "pointer", outline: "none", minWidth: 140 }}>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
);

const tooltipStyle = {
  contentStyle: { background: "#0C211A", border: `0.5px solid ${C.border}`, borderRadius: 8, fontSize: 12, color: C.text },
  labelStyle: { color: C.textMuted, fontSize: 11 },
};

function StartupCaseStudy() {
  const [skillFilter, setSkillFilter] = useState("all");
  const [cityFilter,  setCityFilter]  = useState("all");

  const filteredCapability = useMemo(() => skillFilter === "all" ? capabilityData : capabilityData.filter(d => d.skill === skillFilter), [skillFilter]);
  const filteredCities     = useMemo(() => cityFilter  === "all" ? cityScores : cityScores.filter(c => c.city === cityFilter), [cityFilter]);

  const resetFilters = () => { setSkillFilter("all"); setCityFilter("all"); };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: C.text, maxWidth: 1100, margin: "0 auto", padding: "32px 20px" }}>

      <div style={{ background: "#0C211A", border: `1px solid ${C.border}`, borderRadius: 12, padding: "24px 28px", marginBottom: 24 }}>
        <div>
          <Tag color="coral">Leadership Development</Tag>
          <Tag color="teal">Performance Dashboards</Tag>
        </div>
        <div style={{ fontSize: 11, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", margin: "8px 0 6px" }}>Home-care Startup · Pan-India · Series A · 14 cities</div>
        <div style={{ fontSize: 22, fontWeight: 500, lineHeight: 1.4, marginBottom: 20 }}>
          Building a performance culture and decision-grade reporting<br />
          infrastructure for a rapidly scaling home-care brand
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", color: C.textMuted, marginBottom: 6 }}>Challenge</div>
            <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.65 }}>
              Rapid expansion across 14 cities had outpaced the organisation's management infrastructure. City leads were making decisions reactively, KPIs were undefined across clinical, operations and commercial functions, and the leadership team was flying blind, with a Series B raise on the horizon and no investor-grade reporting in place.
            </div>
          </div>
          <div>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", color: C.textMuted, marginBottom: 6 }}>What EVARA did</div>
            <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.65 }}>
              Designed a KPI framework across all three functions, built a weekly leadership dashboard deployed in 3 weeks, and delivered a structured capability programme for 14 city leads covering data literacy, financial acumen and team management. Monthly performance reviews embedded with the founding team to sustain the culture beyond the engagement.
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: 8 }}><SectionLabel>Key performance indicators</SectionLabel></div>
      <div style={{ display: "flex", gap: 1, background: C.border, borderRadius: 12, overflow: "hidden", marginBottom: 24 }}>
        <KPICard num="14"       label="City leads certified"       delta="Across 3-function KPI framework" />
        <KPICard num="3 weeks"  label="Dashboard rollout time"     delta="Full adoption by week 4" />
        <KPICard num="2.3×"     label="Decision speed improvement" delta="↑ from baseline assessment" />
        <KPICard num="Series B" label="Raised post-engagement"     delta="4 months after programme end" />
      </div>

      <div style={{ background: "#0C211A", border: `1px solid ${C.border}`, borderRadius: 12, padding: "14px 20px", marginBottom: 20, display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-end" }}>
        <FilterPill label="Skill area" value={skillFilter} onChange={setSkillFilter}
          options={[{ value: "all", label: "All skill areas" }, ...capabilityData.map(d => ({ value: d.skill, label: d.skill }))]} />
        <FilterPill label="City" value={cityFilter} onChange={setCityFilter}
          options={[{ value: "all", label: "All cities" }, ...cityScores.map(c => ({ value: c.city, label: c.city }))]} />
        <button onClick={resetFilters} style={{ background: "#0C211A", border: `1px solid ${C.green}`, color: C.green, fontSize: 12, padding: "6px 14px", borderRadius: 6, cursor: "pointer", fontFamily: "inherit", marginBottom: 2 }}>Reset filters</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <ChartCard title="Leadership capability scores by skill area, before vs after (%)">
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={filteredCapability} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="skill" tick={{ fontSize: 9, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => v + "%"} />
              <Tooltip {...tooltipStyle} formatter={v => v + "%"} />
              <Legend wrapperStyle={{ fontSize: 11, color: C.textMuted }} />
              <Bar dataKey="before" name="Before" fill={C.gray}  radius={[3,3,0,0]} />
              <Bar dataKey="after"  name="After"  fill={C.green} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="KPI tracking coverage by function, before vs after (%)">
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={kpiCoverageData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="fn" tick={{ fontSize: 11, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => v + "%"} />
              <Tooltip {...tooltipStyle} formatter={v => v + "%"} />
              <Legend wrapperStyle={{ fontSize: 11, color: C.textMuted }} />
              <Bar dataKey="before" name="Before" fill={C.gray}  radius={[3,3,0,0]} />
              <Bar dataKey="after"  name="After"  fill={C.green} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 16 }}>
        <ChartCard title="City lead capability improvements">
          {capabilityMetrics.map(m => (<HBarMetric key={m.label} label={m.label} before={m.before} after={m.after} />))}
        </ChartCard>

        <ChartCard title="Dashboard adoption rate over 12 weeks (%)">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={adoptionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="week" tick={{ fontSize: 9, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 110]} tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => v + "%"} />
              <Tooltip {...tooltipStyle} formatter={v => v + "%"} />
              <Line type="monotone" dataKey="rate" stroke={C.green} strokeWidth={2.5} dot={{ r: 3, fill: C.green }} name="Adoption rate" fill="rgba(29,158,117,0.08)" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="City lead performance score trend (/5)">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={performanceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="point" tick={{ fontSize: 9, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis domain={[1, 5]} tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <Tooltip {...tooltipStyle} formatter={v => v + " / 5"} />
              <Legend wrapperStyle={{ fontSize: 10, color: C.textMuted }} />
              <Line type="monotone" dataKey="clinical"   stroke={C.green}  strokeWidth={2} dot={{ r: 3 }} name="Clinical"    />
              <Line type="monotone" dataKey="ops"        stroke={C.gray}   strokeWidth={2} dot={{ r: 3 }} name="Operations"  />
              <Line type="monotone" dataKey="commercial" stroke={C.purple} strokeWidth={2} dot={{ r: 3 }} name="Commercial"  />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="City lead final capability score by city (%)" style={{ marginBottom: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 32px", marginTop: 8 }}>
          {filteredCities.map(c => (
            <div key={c.city} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 11, color: C.textMuted, width: 90, flexShrink: 0 }}>{c.city}</span>
              <div style={{ flex: 1, height: 6, background: C.border, borderRadius: 3, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${c.score}%`, background: C.green, borderRadius: 3 }} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 500, color: C.text, width: 32, textAlign: "right" }}>{c.score}%</span>
            </div>
          ))}
        </div>
      </ChartCard>

      <div style={{ background: "#0C211A", border: `1px solid ${C.border}`, borderRadius: 12, padding: "20px 24px", marginBottom: 24 }}>
        <SectionLabel>Key insights</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            "Data literacy was the most critical gap, city leads were managing teams without being able to interpret their own performance reports. This was addressed in week one of the programme",
            "Dashboard adoption reached 100% by week 4, with city leads initiating weekly data reviews independently, without prompting from the founding team",
            "The KPI framework directly supported the Series B pitch, investors cited the quality of operational reporting as a key factor in their conviction",
            "Three months post-programme, 11 of 14 city leads had embedded monthly performance reviews into their team rhythms without EVARA involvement",
          ].map((text, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "8px 0", borderBottom: `1px solid ${C.grayLight}` }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.green, marginTop: 5, flexShrink: 0 }} />
              <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.5 }}>{text}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ fontSize: 10, color: C.textMuted, textAlign: "center", padding: "10px 0", opacity: 0.7 }}>
        All data is simulated for demonstration purposes only. Does not represent actual organisational information. · EVARA · evara.solutions
      </div>
    </div>
  );
}

export default function CaseStudyStartup() {
  return (
    <SiteLayout>
      <section className="section-pad bg-sage-gradient pb-12" data-testid="case-startup-hero">
        <div className="max-w-6xl mx-auto">
          <Link to="/case-studies" className="hairline-link text-sm inline-flex items-center gap-2" data-testid="back-to-cases">
            <ArrowLeft size={14} /> Back to case studies
          </Link>
          <div className="eyebrow mt-6">Case Study · Healthcare Startup</div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-5 leading-[1.05]">
            Series-A home-care startup. <em className="not-italic text-[var(--evara-primary)] font-medium">performance culture across 14 cities.</em>
          </h1>
        </div>
      </section>

      <section><StartupCaseStudy /></section>

      <section className="section-pad" data-testid="case-startup-cta">
        <div className="max-w-6xl mx-auto glass-card p-10 md:p-14 flex flex-col md:flex-row gap-8 items-center justify-between">
          <div>
            <div className="eyebrow">Scaling fast?</div>
            <h2 className="font-serif text-2xl md:text-4xl mt-4 leading-tight">
              Build the reporting and capability layer. <em className="not-italic text-[var(--evara-primary)] font-medium">before you outgrow it.</em>
            </h2>
          </div>
          <Link to="/contact" className="btn-primary" data-testid="case-startup-cta-btn">
            Schedule a Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
