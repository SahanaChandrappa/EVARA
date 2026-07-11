// Sample dashboard data per service — illustrative only.
// Numbers are realistic examples used purely for visual/preview purposes.

export const SERVICE_DASHBOARDS = {
  transformation: {
    title: "Operational Excellence Cockpit",
    subtitle: "OPD, IPD & Discharge performance overview",
    kpis: [
      { label: "OPD wait time", value: "-32%", trend: "down", tone: "good" },
      { label: "Discharge TAT", value: "2.1h", trend: "down", tone: "good" },
      { label: "Bed occupancy", value: "87%", trend: "up", tone: "good" },
      { label: "OT utilization", value: "78%", trend: "up", tone: "good" },
    ],
    chart: {
      type: "bar",
      caption: "Cycle-time reduction across key journeys (minutes)",
      data: [
        { name: "OPD", before: 48, after: 32 },
        { name: "IPD Adm.", before: 95, after: 60 },
        { name: "Lab TAT", before: 72, after: 41 },
        { name: "Pharmacy", before: 22, after: 12 },
        { name: "Discharge", before: 210, after: 128 },
      ],
      series: [
        { key: "before", label: "Before", color: "#C8D8CF" },
        { key: "after", label: "After EVARA", color: "#17694A" },
      ],
    },
    secondaryChart: {
      type: "line",
      caption: "Monthly patient throughput (indexed 100 = Jan)",
      data: [
        { m: "Jan", value: 100 },
        { m: "Feb", value: 104 },
        { m: "Mar", value: 108 },
        { m: "Apr", value: 115 },
        { m: "May", value: 122 },
        { m: "Jun", value: 131 },
      ],
      color: "#17694A",
    },
  },

  analytics: {
    title: "Clinical & IVF Analytics Board",
    subtitle: "Cycle outcomes, conversions and revenue signal",
    kpis: [
      { label: "IVF success rate", value: "42.3%", trend: "up", tone: "good" },
      { label: "Consult → Cycle", value: "38%", trend: "up", tone: "good" },
      { label: "Revenue vs plan", value: "+12%", trend: "up", tone: "good" },
      { label: "Data lag", value: "< 24h", trend: "down", tone: "good" },
    ],
    chart: {
      type: "line",
      caption: "IVF success rate by patient age band (%)",
      data: [
        { age: "<30", rate: 54 },
        { age: "30-34", rate: 48 },
        { age: "35-37", rate: 41 },
        { age: "38-40", rate: 30 },
        { age: "41-42", rate: 18 },
        { age: ">42", rate: 8 },
      ],
      seriesKey: "rate",
      color: "#17694A",
    },
    secondaryChart: {
      type: "area",
      caption: "Revenue actual vs forecast (INR Cr)",
      data: [
        { m: "Q1", forecast: 4.2, actual: 4.4 },
        { m: "Q2", forecast: 4.6, actual: 5.1 },
        { m: "Q3", forecast: 5.0, actual: 5.6 },
        { m: "Q4", forecast: 5.4, actual: 6.1 },
      ],
      series: [
        { key: "forecast", label: "Forecast", color: "#A9CBB8" },
        { key: "actual", label: "Actual", color: "#17694A" },
      ],
    },
  },

  quality: {
    title: "NABH / JCI Readiness Tracker",
    subtitle: "Chapter-wise compliance & audit readiness",
    kpis: [
      { label: "Overall compliance", value: "92%", trend: "up", tone: "good" },
      { label: "Open NCRs", value: "7", trend: "down", tone: "good" },
      { label: "Mock-audit score", value: "88/100", trend: "up", tone: "good" },
      { label: "Chapters ready", value: "9 / 10", trend: "up", tone: "good" },
    ],
    chart: {
      type: "bar",
      caption: "Compliance % by NABH chapter",
      data: [
        { name: "AAC", score: 94 },
        { name: "COP", score: 88 },
        { name: "MOM", score: 91 },
        { name: "PRE", score: 95 },
        { name: "HIC", score: 82 },
        { name: "PSQ", score: 90 },
        { name: "ROM", score: 96 },
      ],
      seriesKey: "score",
      color: "#17694A",
      max: 100,
    },
    secondaryChart: {
      type: "line",
      caption: "Compliance trajectory over 6 months (%)",
      data: [
        { m: "M1", value: 64 },
        { m: "M2", value: 71 },
        { m: "M3", value: 78 },
        { m: "M4", value: 83 },
        { m: "M5", value: 88 },
        { m: "M6", value: 92 },
      ],
      color: "#17694A",
    },
  },

  leadership: {
    title: "Capability Building Dashboard",
    subtitle: "Learning journeys, adoption and behaviour uplift",
    kpis: [
      { label: "Programs delivered", value: "24", trend: "up", tone: "good" },
      { label: "Completion rate", value: "94%", trend: "up", tone: "good" },
      { label: "Competency uplift", value: "+45%", trend: "up", tone: "good" },
      { label: "Certified trainers", value: "18", trend: "up", tone: "good" },
    ],
    chart: {
      type: "bar",
      caption: "Pre vs post-training competency score (out of 10)",
      data: [
        { name: "Comms", pre: 5.1, post: 8.2 },
        { name: "Empathy", pre: 5.6, post: 8.6 },
        { name: "Sales", pre: 4.4, post: 7.9 },
        { name: "Clinical", pre: 6.2, post: 8.8 },
        { name: "Leadership", pre: 5.0, post: 8.1 },
      ],
      series: [
        { key: "pre", label: "Pre", color: "#C8D8CF" },
        { key: "post", label: "Post", color: "#17694A" },
      ],
    },
    secondaryChart: {
      type: "line",
      caption: "Adoption of new SOPs post-training (%)",
      data: [
        { m: "W1", value: 42 },
        { m: "W2", value: 58 },
        { m: "W3", value: 71 },
        { m: "W4", value: 82 },
        { m: "W6", value: 89 },
        { m: "W8", value: 93 },
      ],
      color: "#17694A",
    },
  },

  experience: {
    title: "Patient Experience Board",
    subtitle: "NPS, complaints & journey signal",
    kpis: [
      { label: "NPS score", value: "+62", trend: "up", tone: "good" },
      { label: "Complaint volume", value: "-38%", trend: "down", tone: "good" },
      { label: "First-call resolution", value: "86%", trend: "up", tone: "good" },
      { label: "CSAT (5★)", value: "4.6 / 5", trend: "up", tone: "good" },
    ],
    chart: {
      type: "line",
      caption: "NPS trend over 6 months",
      data: [
        { m: "Jan", value: 28 },
        { m: "Feb", value: 34 },
        { m: "Mar", value: 41 },
        { m: "Apr", value: 49 },
        { m: "May", value: 57 },
        { m: "Jun", value: 62 },
      ],
      color: "#17694A",
    },
    secondaryChart: {
      type: "bar",
      caption: "Top complaint categories (share %)",
      data: [
        { name: "Wait time", value: 34 },
        { name: "Billing", value: 22 },
        { name: "Communication", value: 18 },
        { name: "Cleanliness", value: 12 },
        { name: "Coordination", value: 9 },
        { name: "Others", value: 5 },
      ],
      seriesKey: "value",
      color: "#17694A",
      max: 40,
    },
  },

  dashboards: {
    title: "Executive KPI Cockpit",
    subtitle: "Decision-grade dashboards across the business",
    kpis: [
      { label: "KPIs tracked", value: "128", trend: "up", tone: "good" },
      { label: "Reports automated", value: "42", trend: "up", tone: "good" },
      { label: "Refresh cadence", value: "Daily", trend: "up", tone: "good" },
      { label: "Decision latency", value: "-3× faster", trend: "down", tone: "good" },
    ],
    chart: {
      type: "area",
      caption: "Revenue, cost & margin trend (indexed 100)",
      data: [
        { m: "Jan", revenue: 100, cost: 84, margin: 16 },
        { m: "Feb", revenue: 106, cost: 86, margin: 20 },
        { m: "Mar", revenue: 112, cost: 88, margin: 24 },
        { m: "Apr", revenue: 118, cost: 89, margin: 29 },
        { m: "May", revenue: 124, cost: 91, margin: 33 },
        { m: "Jun", revenue: 131, cost: 92, margin: 39 },
      ],
      series: [
        { key: "revenue", label: "Revenue", color: "#17694A" },
        { key: "cost", label: "Cost", color: "#A9CBB8" },
      ],
    },
    secondaryChart: {
      type: "bar",
      caption: "Function-wise KPI health (score / 100)",
      data: [
        { name: "OPD", value: 88 },
        { name: "IPD", value: 82 },
        { name: "Lab", value: 91 },
        { name: "Pharmacy", value: 76 },
        { name: "Finance", value: 84 },
        { name: "HR", value: 79 },
      ],
      seriesKey: "value",
      color: "#17694A",
      max: 100,
    },
  },

  assessment: {
    title: "Operational Assessment Scorecard",
    subtitle: "Maturity across five pillars & priority opportunities",
    kpis: [
      { label: "Overall maturity", value: "Level 3.2", trend: "up", tone: "good" },
      { label: "Opportunities", value: "42 flagged", trend: "up", tone: "neutral" },
      { label: "Quick wins", value: "14", trend: "up", tone: "good" },
      { label: "Est. ROI", value: "3.4×", trend: "up", tone: "good" },
    ],
    chart: {
      type: "bar",
      caption: "Maturity score across pillars (1-5)",
      data: [
        { name: "People", current: 2.8, target: 4.2 },
        { name: "Processes", current: 3.1, target: 4.5 },
        { name: "Technology", current: 2.4, target: 4.0 },
        { name: "Quality", current: 3.5, target: 4.6 },
        { name: "Governance", current: 3.0, target: 4.3 },
      ],
      series: [
        { key: "current", label: "Current", color: "#C8D8CF" },
        { key: "target", label: "Target", color: "#17694A" },
      ],
      max: 5,
    },
    secondaryChart: {
      type: "line",
      caption: "Opportunity mix by impact & effort",
      data: [
        { m: "Low effort", value: 14 },
        { m: "Med effort", value: 18 },
        { m: "High effort", value: 10 },
      ],
      color: "#17694A",
    },
  },
};
