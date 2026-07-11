import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { ArrowLeft, ArrowRight } from "lucide-react";

import SiteLayout from "@/components/SiteLayout";

// ── Colour tokens ────────────────────────────────────────────
const C = {
  green:      "#3DDC97",
  greenLight: "#113426",
  greenDark:  "#A7F3D0",
  greenMid:   "#6EE7B7",
  amber:      "#F6C066",
  amberLight: "#342A12",
  amberDark:  "#FFDFA8",
  coral:      "#FF8A5C",
  coralLight: "#3A2018",
  coralDark:  "#FFC0A6",
  gray:       "#4E635A",
  grayLight:  "#12251D",
  border:     "#1E332A",
  text:       "#ECF5EF",
  textMuted:  "#8FA69A",
};

// ── Data ─────────────────────────────────────────────────────
const qualityDomainData = [
  { domain: "Patient Safety",    before: 38, after: 92 },
  { domain: "Documentation",     before: 34, after: 94 },
  { domain: "Infection Control", before: 45, after: 90 },
  { domain: "Quality Mgmt",      before: 41, after: 91 },
  { domain: "Staff Competency",  before: 52, after: 88 },
];

const siteReadinessDistribution = [
  { range: "<50%",   before: 5, after: 0  },
  { range: "50–70%", before: 4, after: 0  },
  { range: "70–85%", before: 3, after: 0  },
  { range: "85–95%", before: 0, after: 10 },
  { range: ">95%",   before: 0, after: 2  },
];

const readinessTrend = [
  { month: "M1", score: 43 }, { month: "M2", score: 51 }, { month: "M3", score: 58 },
  { month: "M4", score: 64 }, { month: "M5", score: 71 }, { month: "M6", score: 76 },
  { month: "M7", score: 82 }, { month: "M8", score: 87 }, { month: "M9", score: 91 },
];

const championScores = [
  { stage: "Pre-training",     score: 41, fill: C.gray  },
  { stage: "Mid-programme",    score: 67, fill: C.amber },
  { stage: "Final assessment", score: 88, fill: C.green },
];

const sopMetrics = [
  { label: "SOP availability",   before: 34, after: 98 },
  { label: "Document accuracy",  before: 41, after: 94 },
  { label: "Staff SOP adherence",before: 28, after: 89 },
  { label: "Incident reporting", before: 19, after: 91 },
];

const siteScores = [
  { site: "Pune - Main",  score: 96 },
  { site: "Nashik",       score: 94 },
  { site: "Mumbai - W",   score: 93 },
  { site: "Aurangabad",   score: 92 },
  { site: "Pune - East",  score: 91 },
  { site: "Nagpur",       score: 91 },
  { site: "Kolhapur",     score: 90 },
  { site: "Mumbai - E",   score: 90 },
  { site: "Solapur",      score: 89 },
  { site: "Amravati",     score: 88 },
  { site: "Thane",        score: 88 },
  { site: "Nanded",       score: 86 },
];

// ── Sub-components ───────────────────────────────────────────
const Tag = ({ children, color = "amber" }) => {
  const styles = {
    amber: { bg: C.amberLight, fg: C.amberDark },
    coral: { bg: C.coralLight, fg: C.coralDark },
  };
  return (
    <span style={{
      display: "inline-block",
      background: styles[color].bg, color: styles[color].fg,
      fontSize: 11, fontWeight: 500, padding: "3px 10px",
      borderRadius: 99, marginRight: 6, marginBottom: 6,
    }}>{children}</span>
  );
};

const KPICard = ({ num, label, delta, positive = true }) => (
  <div style={{ background: C.grayLight, padding: "16px 20px", flex: 1, minWidth: 120 }}>
    <div style={{ fontSize: 24, fontWeight: 500, color: C.greenDark }}>{num}</div>
    <div style={{ fontSize: 11, color: C.textMuted, marginTop: 3 }}>{label}</div>
    <div style={{ fontSize: 11, color: positive ? C.green : C.coralDark, marginTop: 4, fontWeight: 500 }}>{delta}</div>
  </div>
);

const ChartCard = ({ title, children, style }) => (
  <div style={{
    background: "#0C211A", border: `0.5px solid ${C.border}`,
    borderRadius: 10, padding: "16px 18px", ...style,
  }}>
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
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{
        fontSize: 12, border: `1px solid ${C.border}`, borderRadius: 6,
        padding: "5px 10px", background: "#0C211A", color: C.text,
        cursor: "pointer", outline: "none", minWidth: 140,
      }}
    >
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
);

const tooltipStyle = {
  contentStyle: { background: "#0C211A", border: `0.5px solid ${C.border}`, borderRadius: 8, fontSize: 12, color: C.text },
  labelStyle: { color: C.textMuted, fontSize: 11 },
};

function NABHCaseStudy() {
  const [domainFilter, setDomainFilter] = useState("all");
  const [siteFilter,   setSiteFilter]   = useState("all");

  const filteredDomainData = useMemo(() =>
    domainFilter === "all" ? qualityDomainData : qualityDomainData.filter(d => d.domain === domainFilter),
    [domainFilter]
  );

  const filteredSiteScores = useMemo(() =>
    siteFilter === "all" ? siteScores : siteScores.filter(s => s.site === siteFilter),
    [siteFilter]
  );

  const resetFilters = () => {
    setDomainFilter("all");
    setSiteFilter("all");
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: C.text, maxWidth: 1100, margin: "0 auto", padding: "32px 20px" }}>

      <div style={{ background: "#0C211A", border: `1px solid ${C.border}`, borderRadius: 12, padding: "24px 28px", marginBottom: 24 }}>
        <div>
          <Tag color="amber">Quality &amp; Accreditation</Tag>
          <Tag color="coral">Leadership Development</Tag>
        </div>
        <div style={{ fontSize: 11, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", margin: "8px 0 6px" }}>
          Diagnostic Chain · Maharashtra · 12 locations
        </div>
        <div style={{ fontSize: 22, fontWeight: 500, lineHeight: 1.4, marginBottom: 20 }}>
          NABH accreditation across 12 sites in 9 months.<br />after two failed attempts
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", color: C.textMuted, marginBottom: 6 }}>Challenge</div>
            <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.65 }}>
              The group had failed NABH accreditation twice. Documentation was inconsistent across all 12 sites, SOPs were either missing or unenforced, and quality champions at branch level lacked both the capability and authority to drive change. Senior leadership was losing confidence in the accreditation goal entirely.
            </div>
          </div>
          <div>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", color: C.textMuted, marginBottom: 6 }}>What EVARA did</div>
            <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.65 }}>
              Ran a structured gap assessment across all 12 locations. Standardised documentation and SOPs organisation-wide. Delivered a train-the-trainer programme certifying 24 internal quality champions, two per site. Ran two mock audits in the final quarter to stress-test readiness and embed audit-day confidence across teams.
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: 8 }}><SectionLabel>Key performance indicators</SectionLabel></div>
      <div style={{ display: "flex", gap: 1, background: C.border, borderRadius: 12, overflow: "hidden", marginBottom: 24 }}>
        <KPICard num="12/12"    label="Sites NABH-accredited"       delta="↑ from 0/12 before" />
        <KPICard num="9 months" label="Assessment to accreditation" delta="vs 18-month industry avg" />
        <KPICard num="24"       label="Quality champions certified" delta="2 per site, train-the-trainer" />
        <KPICard num="91%"      label="Avg audit score"             delta="↑ from 43% at baseline" />
      </div>

      <div style={{
        background: "#0C211A", border: `1px solid ${C.border}`, borderRadius: 12,
        padding: "14px 20px", marginBottom: 20,
        display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-end",
      }}>
        <FilterPill label="Quality domain" value={domainFilter} onChange={setDomainFilter}
          options={[{ value: "all", label: "All domains" }, ...qualityDomainData.map(d => ({ value: d.domain, label: d.domain }))]} />
        <FilterPill label="Site" value={siteFilter} onChange={setSiteFilter}
          options={[{ value: "all", label: "All sites" }, ...siteScores.map(s => ({ value: s.site, label: s.site }))]} />
        <button onClick={resetFilters} style={{
          background: "#0C211A", border: `1px solid ${C.green}`, color: C.green,
          fontSize: 12, padding: "6px 14px", borderRadius: 6, cursor: "pointer",
          fontFamily: "inherit", marginBottom: 2,
        }}>Reset filters</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <ChartCard title="Quality scores by domain, before vs after (%)">
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={filteredDomainData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="domain" tick={{ fontSize: 9, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => v + "%"} />
              <Tooltip {...tooltipStyle} formatter={v => v + "%"} />
              <Legend wrapperStyle={{ fontSize: 11, color: C.textMuted }} />
              <Bar dataKey="before" name="Before" fill={C.gray}  radius={[3,3,0,0]} />
              <Bar dataKey="after"  name="After"  fill={C.green} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Site readiness score distribution (no. of sites)">
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={siteReadinessDistribution} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="range" tick={{ fontSize: 11, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} label={{ value: "No. of sites", angle: -90, position: "insideLeft", style: { fontSize: 10, fill: C.textMuted } }} />
              <Tooltip {...tooltipStyle} formatter={v => v + " sites"} />
              <Legend wrapperStyle={{ fontSize: 11, color: C.textMuted }} />
              <Bar dataKey="before" name="Before" fill={C.gray}  radius={[3,3,0,0]} />
              <Bar dataKey="after"  name="After"  fill={C.green} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 16 }}>
        <ChartCard title="Documentation & SOP compliance">
          {sopMetrics.map(m => (
            <HBarMetric key={m.label} label={m.label} before={m.before} after={m.after} />
          ))}
        </ChartCard>

        <ChartCard title="Overall readiness score, 9-month journey (%)">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={readinessTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis domain={[30, 100]} tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => v + "%"} />
              <Tooltip {...tooltipStyle} formatter={v => v + "%"} />
              <Line type="monotone" dataKey="score" stroke={C.green} strokeWidth={2.5}
                dot={{ r: 3, fill: C.green }} name="Readiness score"
                label={{ position: "top", fontSize: 9, fill: C.textMuted }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Quality champion assessment scores (%)">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={championScores}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="stage" tick={{ fontSize: 9, fill: C.textMuted }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: C.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => v + "%"} />
              <Tooltip {...tooltipStyle} formatter={v => v + "%"} />
              <Bar dataKey="score" name="Score" radius={[3,3,0,0]} isAnimationActive={true}>
                {championScores.map((entry, i) => (
                  <rect key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Per-site readiness score at final audit (%)" style={{ marginBottom: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 24px", marginTop: 8 }}>
          {filteredSiteScores.map(s => (
            <div key={s.site} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 11, color: C.textMuted, width: 100, flexShrink: 0 }}>{s.site}</span>
              <div style={{ flex: 1, height: 6, background: C.border, borderRadius: 3, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${s.score}%`, background: C.green, borderRadius: 3 }} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 500, color: C.text, width: 36, textAlign: "right" }}>{s.score}%</span>
            </div>
          ))}
        </div>
      </ChartCard>

      <div style={{ background: "#0C211A", border: `1px solid ${C.border}`, borderRadius: 12, padding: "20px 24px", marginBottom: 24 }}>
        <SectionLabel>Key insights</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            "The two previous failures were rooted in documentation gaps, not clinical quality. Standardising SOPs alone raised audit scores by 28 points on average",
            "Certifying 2 quality champions per site created internal accountability and eliminated dependency on external consultants for ongoing compliance",
            "Mock audits in months 8 and 9 surfaced 14 critical gaps that were remediated before the real audit, zero critical findings on audit day",
            "All 12 sites cleared in a single audit cycle, the first time in the group's history. Incident reporting compliance held at 89% three months post-accreditation",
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

export default function CaseStudyNABH() {
  return (
    <SiteLayout>
      <section className="section-pad bg-sage-gradient pb-12" data-testid="case-nabh-hero">
        <div className="max-w-6xl mx-auto">
          <Link to="/case-studies" className="hairline-link text-sm inline-flex items-center gap-2" data-testid="back-to-cases">
            <ArrowLeft size={14} /> Back to case studies
          </Link>
          <div className="eyebrow mt-6">Case Study · NABH Accreditation</div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-5 leading-[1.05]">
            12-site diagnostic chain. <em className="not-italic text-[var(--evara-primary)] font-medium">NABH accredited in 9 months.</em>
          </h1>
        </div>
      </section>

      <section><NABHCaseStudy /></section>

      <section className="section-pad" data-testid="case-nabh-cta">
        <div className="max-w-6xl mx-auto glass-card p-10 md:p-14 flex flex-col md:flex-row gap-8 items-center justify-between">
          <div>
            <div className="eyebrow">Targeting accreditation?</div>
            <h2 className="font-serif text-2xl md:text-4xl mt-4 leading-tight">
              Map your NABH journey. <em className="not-italic text-[var(--evara-primary)] font-medium">with confidence.</em>
            </h2>
          </div>
          <Link to="/contact" className="btn-primary" data-testid="case-nabh-cta-btn">
            Schedule a Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
