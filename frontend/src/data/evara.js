// EVARA brand and content constants
export const EVARA = {
  name: "EVARA",
  fullName: "Ever Growing Excellence",
  tagline: "Empowering Healthcare Through Excellence",
  heroSubhead:
    "Healthcare transformation, analytics, quality, and capability-building for hospitals, IVF centres, fertility clinics, diagnostics, wellness organizations, and healthcare startups.",
  mission:
    "EVARA helps healthcare organisations turn data, training and quality initiatives into measurable, sustainable improvement, partnering from assessment to implementation.",
  vision:
    "To become the most trusted healthcare transformation partner across healthcare ecosystems.",
  about:
    "EVARA (Ever Growing Excellence) is a healthcare transformation studio based in India. We partner with healthcare leaders to translate insight into measurable outcomes, combining clinical depth, analytical rigor and structured capability building. We do not stop at recommendations; we walk alongside our clients from initial assessment through implementation and sustained culture change.",
  logoUrl:
    "https://customer-assets.emergentagent.com/job_eb045582-601e-4c8b-b9dc-5bb3f5ba0559/artifacts/s8tgajpa_EVARA%20LOGO%20HD.png",
  contact: {
    email: "enquiry@evara.solutions",
    phone: "+91 80882 37915",
    address: "Bengaluru, Karnataka, India",
    linkedin: "https://www.linkedin.com/company/evara-healthcare-consultancy/",
  },
};

export const VALUES = [
  { title: "Empathy", body: "Patients and people first, always." },
  { title: "Excellence", body: "Uncompromising standards in every engagement." },
  { title: "Integrity", body: "Honest counsel, transparent outcomes." },
  { title: "Innovation", body: "Evidence-led ideas, applied with rigor." },
  { title: "Accountability", body: "We own the result, not just the deck." },
  { title: "Continuous Improvement", body: "Better every quarter, every cycle." },
];

// Six-phase transformation framework
export const HETS_PHASES = [
  {
    num: "01",
    title: "Analyze",
    icon: "Search",
    summary:
      "Build a complete picture of current state through data-driven assessment.",
    bullets: [
      "Patient experience insights",
      "Operational performance baseline",
      "Statistical gap analysis",
      "Predictive trend mapping",
    ],
  },
  {
    num: "02",
    title: "Diagnose",
    icon: "Stethoscope",
    summary:
      "Identify root causes behind performance gaps and prioritise strategic levers.",
    bullets: [
      "Root cause analysis",
      "Maturity benchmarking",
      "Significance testing",
      "Transformation roadmap",
    ],
  },
  {
    num: "03",
    title: "Design",
    icon: "PenTool",
    summary:
      "Design future-ready systems, processes and service models.",
    bullets: [
      "Future-state journey maps",
      "SOPs & service standards",
      "Governance framework",
      "Outcome measurement model",
    ],
  },
  {
    num: "04",
    title: "Implement",
    icon: "Rocket",
    summary:
      "Roll out changes across teams, systems and patient touchpoints with rigor.",
    bullets: [
      "Pilot & scale playbooks",
      "Process change management",
      "System & workflow updates",
      "Stakeholder alignment",
    ],
  },
  {
    num: "05",
    title: "Train",
    icon: "GraduationCap",
    summary:
      "Build the capability, clinical, behavioural and leadership, that sustains change.",
    bullets: [
      "Capability building academy",
      "Soft-skill & leadership programs",
      "Train-the-trainer certification",
      "Custom learning journeys",
    ],
  },
  {
    num: "06",
    title: "Sustain",
    icon: "Repeat",
    summary:
      "Embed governance, performance reviews and culture so improvement compounds.",
    bullets: [
      "Performance reviews",
      "Culture & engagement loops",
      "Quality dashboards",
      "Continuous improvement cycles",
    ],
  },
];

// Seven core services
export const SERVICES = [
  {
    key: "transformation",
    title: "Healthcare Transformation & Operational Excellence",
    icon: "ShieldCheck",
    blurb:
      "End-to-end transformation across OPD, IPD, ER and discharge, patient journey mapping, service-excellence frameworks, process redesign and operational efficiency.",
    overview:
      "Hospitals and clinics lose time, revenue, and patient trust in the gaps between departments — the handoff from OPD to diagnostics, the wait between admission and bed allocation, the friction at discharge. EVARA's Healthcare Transformation practice maps the entire patient journey end-to-end, identifies where value leaks out of the system, and redesigns workflows so every touchpoint — OPD, IPD, ER, and discharge — runs on a shared, measurable standard of excellence. We work inside your operations, not around them, so the redesign reflects how your teams actually function and can be sustained after we leave.",
    whoItsFor:
      "Hospitals, multispecialty clinics, IVF and fertility centres, diagnostic chains, and healthcare startups scaling operations who are seeing symptoms like long patient wait times, bottlenecked departments, inconsistent SOP adherence, or discharge delays.",
    deliverables: [
      "Current-state process maps for OPD, IPD, ER, and discharge journeys",
      "Bottleneck and root-cause analysis with quantified impact (time, cost, patient experience)",
      "Redesigned SOPs and workflow blueprints per department",
      "Service-excellence framework tailored to your care setting",
      "Change management and staff rollout plan",
      "90-day implementation roadmap with milestones",
    ],
    process: [
      { phase: "Analyze", body: "Shadow the patient journey and operational data to surface the real friction points, not assumed ones." },
      { phase: "Diagnose", body: "Root-cause the bottlenecks and quantify their impact on time, cost and patient experience." },
      { phase: "Design", body: "Redesign workflows, SOPs and service-excellence standards around the priorities identified." },
      { phase: "Implement", body: "Roll out the redesign across OPD, IPD, ER and discharge with hands-on transition support." },
      { phase: "Train", body: "Enable department heads and frontline staff so they own and can improve the new operating standard." },
      { phase: "Sustain", body: "Embed governance, cycle-time monitoring and ownership so the gains hold after EVARA exits." },
    ],
    outcomes: [
      "Reduced patient wait times and shorter length-of-stay",
      "Higher bed and resource utilization",
      "Fewer discharge delays and re-work loops",
      "20–40% reduction in patient complaints tied to operational friction",
      "A documented, repeatable operating standard your team can run independently",
    ],
    frameworkPhases: [1, 3, 4, 6],
    stats: [
      { value: 32, suffix: "%", prefix: "-", label: "OPD wait-time reduction" },
      { value: 25, suffix: "%", prefix: "+", label: "Operational efficiency gain" },
      { value: 38, suffix: "%", prefix: "-", label: "Patient complaints tied to friction" },
    ],
  },
  {
    key: "analytics",
    title: "Clinical & Business Analytics",
    icon: "BarChart3",
    blurb:
      "Clinical, IVF, business and patient experience analytics, converting healthcare data into decisions, dashboards and benchmarks.",
    overview:
      "Most healthcare organizations sit on years of clinical and operational data that's never been turned into a decision. EVARA's analytics practice converts your EMR, LIMS, financial, and patient-experience data into clean, benchmarked insight — from clinical outcome trends and IVF cycle performance to occupancy, revenue cycle, and patient satisfaction. We combine clinical domain knowledge with rigorous biostatistics, so the numbers hold up to audit and actually change what leadership decides next.",
    whoItsFor:
      "Hospitals, IVF and fertility clinics, diagnostic labs, and polyclinics that have data but lack the in-house statistical or analytics capacity to turn it into decisions — or whose current reporting doesn't stand up to clinical or regulatory scrutiny.",
    deliverables: [
      "Data audit and cleaning of existing clinical/operational datasets",
      "Clinical outcome and IVF cycle performance analysis (success rates, predictors, benchmarking)",
      "Business performance analytics (revenue cycle, occupancy, payer mix)",
      "Patient experience analytics tied to satisfaction and complaint data",
      "Statistically validated reports suitable for leadership, boards, or publication",
      "Recommendations translated into an action list, not just a report",
    ],
    process: [
      { phase: "Analyze", body: "Audit data sources, quality and gaps across clinical and business systems." },
      { phase: "Diagnose", body: "Confirm the metrics and definitions that actually drive clinical and leadership decisions." },
      { phase: "Design", body: "Build the analytical framework using appropriate statistical methods for the data type." },
      { phase: "Implement", body: "Run the analysis and stress-test findings against known clinical and business logic." },
      { phase: "Train", body: "Hand over reproducible reporting templates and equip your team to run them going forward." },
      { phase: "Sustain", body: "Establish ongoing benchmarking and refresh cadence so insight stays current, not stale." },
    ],
    outcomes: [
      "Clear, benchmarked view of clinical and business performance",
      "Statistically defensible reporting for leadership, investors, or accreditation bodies",
      "Faster, evidence-based decision-making instead of gut-feel",
      "Identification of underperforming service lines or protocols before they become losses",
      "A foundation for ongoing dashboard and KPI tracking",
    ],
    frameworkPhases: [1, 2, 3, 6],
    stats: [
      { value: 42, suffix: "%", label: "IVF success rate (age-banded)" },
      { value: 3, suffix: "×", label: "Faster leadership decisions" },
      { value: 24, suffix: "h", prefix: "<", label: "Data-to-decision latency" },
    ],
  },
  {
    key: "quality",
    title: "Quality & Accreditation Readiness",
    icon: "BadgeCheck",
    blurb:
      "NABH and JCI readiness, clinical audits, documentation reviews and quality indicator monitoring, built to pass audits and improve outcomes.",
    overview:
      "Accreditation shouldn't be a fire drill before a survey. EVARA builds NABH and JCI readiness into your everyday operations — running clinical audits, reviewing documentation against standards, and setting up quality indicator monitoring that keeps you continuously survey-ready. The goal isn't just passing an audit; it's building a quality system that improves patient safety and outcomes year-round.",
    whoItsFor:
      "Hospitals and clinics preparing for NABH or JCI accreditation (first-time or renewal), or organizations whose quality documentation and indicator tracking has fallen behind day-to-day operations.",
    deliverables: [
      "Gap analysis against NABH/JCI standards",
      "Clinical and documentation audits with corrective action plans",
      "Standardized quality indicator dashboard and monitoring cadence",
      "Mock survey and readiness assessment before the actual audit",
      "Staff training on documentation and compliance requirements",
      "Sustainable quality governance structure post-accreditation",
    ],
    process: [
      { phase: "Analyze", body: "Assess current documentation, workflows and clinical practice against the accreditation standard." },
      { phase: "Diagnose", body: "Identify gaps, non-conformities and risk areas with a corrective-action plan for each." },
      { phase: "Design", body: "Build the documentation framework, quality indicators and monitoring cadence." },
      { phase: "Implement", body: "Execute audits, close documentation gaps and stand up indicator tracking." },
      { phase: "Train", body: "Certify department leads and staff on standards, documentation and their compliance role." },
      { phase: "Sustain", body: "Establish ongoing governance and mock-audit cadence so compliance holds year-round." },
    ],
    outcomes: [
      "Audit-ready documentation and clinical processes",
      "Higher first-attempt accreditation success",
      "Continuous quality indicator visibility instead of pre-survey scrambles",
      "Reduced clinical risk and improved patient safety metrics",
      "A quality culture embedded in daily operations, not just audit season",
    ],
    frameworkPhases: [1, 2, 3, 5, 6],
    stats: [
      { value: 92, suffix: "%", label: "NABH compliance achieved" },
      { value: 88, suffix: "/100", label: "Mock-audit readiness score" },
      { value: 9, suffix: "/10", label: "Chapters audit-ready" },
    ],
  },
  {
    key: "leadership",
    title: "Leadership & Capability Development",
    icon: "GraduationCap",
    blurb:
      "Behavioural, scientific and leadership programs that turn frontline teams into a transformation engine, including train-the-trainer certification.",
    overview:
      "Process redesigns and quality systems only work if the people running them are equipped to sustain them. EVARA's Leadership & Capability practice builds that muscle — combining behavioural science, clinical leadership training, and train-the-trainer certification so your frontline and mid-management teams don't just follow new processes, they own and improve them.",
    whoItsFor:
      "Hospitals, clinics, and healthcare organizations undergoing transformation, quality, or culture-change initiatives that need internal capability to sustain the change — not just external consultants running it.",
    deliverables: [
      "Leadership and frontline capability assessment",
      "Customized behavioural and clinical leadership training curriculum",
      "Train-the-trainer certification for internal champions",
      "Coaching and mentoring support during rollout",
      "Capability scorecards to track skill development over time",
      "Sustainability plan for ongoing internal training delivery",
    ],
    process: [
      { phase: "Analyze", body: "Assess current leadership and frontline capability against the behaviours you need." },
      { phase: "Diagnose", body: "Pinpoint the capability, mindset and behaviour gaps most limiting performance today." },
      { phase: "Design", body: "Build a customised curriculum matched to your clinical and operational context." },
      { phase: "Implement", body: "Deliver training, coaching and mentoring alongside real work, not in a vacuum." },
      { phase: "Train", body: "Certify internal champions via train-the-trainer so capability lives inside your walls." },
      { phase: "Sustain", body: "Track skill development and refresh cadence so capability keeps compounding." },
    ],
    outcomes: [
      "Certified internal trainers able to sustain programs without external dependency",
      "Stronger frontline ownership of transformation and quality initiatives",
      "Improved staff engagement and retention",
      "Consistent leadership behaviour across departments",
      "A repeatable capability-building system, not a one-off workshop",
    ],
    frameworkPhases: [2, 3, 5, 6],
    stats: [
      { value: 45, suffix: "%", prefix: "+", label: "Competency uplift, pre vs post" },
      { value: 94, suffix: "%", label: "Training completion rate" },
      { value: 18, label: "Certified internal trainers" },
    ],
  },
  {
    key: "experience",
    title: "Patient Experience Improvement",
    icon: "HeartHandshake",
    blurb:
      "Diagnose, design and embed a patient-first culture, NPS lift, complaint reduction and emotionally intelligent service touchpoints.",
    overview:
      "Clinical excellence alone doesn't guarantee patient loyalty — how patients feel at every touchpoint does. EVARA diagnoses where your patient experience breaks down, redesigns service touchpoints with emotional intelligence built in, and embeds a patient-first culture across staff — moving NPS up and complaints down in a measurable, sustained way.",
    whoItsFor:
      "Hospitals, IVF and fertility clinics, and diagnostic centres facing declining NPS, rising patient complaints, or looking to differentiate on experience in a competitive market.",
    deliverables: [
      "Patient journey and touchpoint diagnostic (surveys, complaint data, mystery patient audits)",
      "Root-cause analysis of experience gaps and complaint drivers",
      "Redesigned service touchpoints and communication scripts",
      "Staff training on emotionally intelligent patient interactions",
      "NPS and complaint-tracking dashboard",
      "Culture-embedding plan for sustained patient-first behaviour",
    ],
    process: [
      { phase: "Analyze", body: "Diagnose experience gaps using patient feedback, complaint data and journey audits." },
      { phase: "Diagnose", body: "Root-cause the moments and behaviours driving NPS drops and complaint spikes." },
      { phase: "Design", body: "Redesign touchpoints, scripts and service-recovery playbooks around the real pain points." },
      { phase: "Implement", body: "Roll out the new touchpoints and behaviours across departments and shifts." },
      { phase: "Train", body: "Equip staff on emotionally intelligent, patient-first interactions with practice and feedback." },
      { phase: "Sustain", body: "Embed patient-first behaviours into onboarding, reviews and NPS tracking." },
    ],
    outcomes: [
      "Measurable NPS improvement",
      "20–40% reduction in patient complaints",
      "Stronger patient loyalty and word-of-mouth referrals",
      "Staff equipped to handle sensitive patient interactions consistently",
      "A patient-first culture that persists beyond the engagement",
    ],
    frameworkPhases: [1, 2, 3, 5, 6],
    stats: [
      { value: 62, prefix: "+", label: "NPS lift after 6 months" },
      { value: 38, suffix: "%", prefix: "-", label: "Reduction in patient complaints" },
      { value: 86, suffix: "%", label: "First-call resolution rate" },
    ],
  },
  {
    key: "dashboards",
    title: "Performance Dashboards & Decision Support",
    icon: "LineChart",
    blurb:
      "Decision-grade dashboards and embedded analytics partnership, KPIs, leadership reviews and statistical rigor on tap.",
    overview:
      "Most hospital dashboards show activity, not decisions. EVARA builds decision-grade dashboards — KPIs that map directly to leadership priorities, refreshed on a cadence that matches your review cycles, backed by real statistical rigor rather than surface-level counts. We don't just hand over a dashboard; we partner on an ongoing basis so your leadership always has analytics support on tap for the decisions that matter.",
    whoItsFor:
      "Hospital and clinic leadership teams who need reliable, board-ready KPI reporting and want ongoing analytics support rather than a one-time report.",
    deliverables: [
      "KPI framework aligned to strategic and operational priorities",
      "Custom dashboard build (clinical, operational, and financial views)",
      "Leadership review cadence and reporting templates",
      "Statistical validation of trends and anomalies flagged in the dashboard",
      "Embedded analytics partnership with defined SLA for ongoing support",
      "Dashboard training for internal teams",
    ],
    process: [
      { phase: "Analyze", body: "Identify the KPIs that actually drive leadership decisions across clinical, ops and finance." },
      { phase: "Diagnose", body: "Confirm metric definitions, review cadence and data ownership with leadership." },
      { phase: "Design", body: "Architect the dashboard structure, data pipeline and statistical validation logic." },
      { phase: "Implement", body: "Build, deploy and connect the dashboard to source systems with a defined refresh SLA." },
      { phase: "Train", body: "Enable leaders and department heads to read, question and act on the dashboards fluently." },
      { phase: "Sustain", body: "Establish an embedded partnership for ongoing updates, deep-dive analysis and reviews." },
    ],
    outcomes: [
      "A single source of truth for leadership decision-making",
      "Faster identification of underperforming areas",
      "Statistically sound trend analysis instead of misleading raw numbers",
      "Consistent, structured leadership review cycles",
      "Ongoing analytics partnership beyond the initial build",
    ],
    frameworkPhases: [1, 3, 4, 6],
    stats: [
      { value: 128, label: "KPIs tracked across functions" },
      { value: 42, label: "Reports fully automated" },
      { value: 3, suffix: "×", label: "Faster decision latency" },
    ],
  },
  {
    key: "assessment",
    title: "Operational Assessment",
    icon: "ClipboardCheck",
    flagship: true,
    blurb:
      "EVARA's flagship diagnostic, a structured six-step review of your people, processes, technology, quality and governance that delivers a prioritized transformation roadmap.",
    overview:
      "Before any transformation, quality, or analytics engagement, there's a question every leadership team needs answered: where exactly are we losing value, and in what order should we fix it? EVARA's Operational Assessment is the flagship diagnostic that answers this — a structured, six-step review across people, processes, technology, quality, and governance — that ends not with a generic report, but a prioritized, sequenced roadmap your team can act on immediately.",
    whoItsFor:
      "Hospitals, IVF and fertility clinics, diagnostic chains, and healthcare organizations that need an objective, comprehensive baseline before committing to a larger transformation, quality, or analytics investment.",
    deliverables: [
      "Structured assessment across five domains: people, processes, technology, quality, governance",
      "Findings report with quantified gaps and risk areas",
      "Prioritized transformation roadmap, sequenced by impact and effort",
      "Leadership presentation and readout session",
      "Recommended engagement pathway (which EVARA practices address which gaps)",
    ],
    process: [
      { phase: "Analyze", body: "Conduct structured interviews, process observation and data review across all five domains." },
      { phase: "Diagnose", body: "Synthesise findings into a quantified gap analysis with clear risk ratings." },
      { phase: "Design", body: "Build a prioritised roadmap, sequencing fixes by impact, effort and dependencies." },
      { phase: "Implement", body: "Kick off quick wins and align leadership on ownership, milestones and success metrics." },
      { phase: "Train", body: "Equip your project team to run the roadmap with rhythm and rigour." },
      { phase: "Sustain", body: "Define baseline metrics and cadence so progress is tracked, visible and defensible." },
    ],
    outcomes: [
      "A clear, objective baseline of organizational health",
      "A prioritized roadmap instead of a generic findings report",
      "Leadership alignment on what to fix first",
      "A defensible business case for follow-on transformation, quality, or analytics work",
      "The foundation for all other EVARA engagements",
    ],
    frameworkPhases: [1, 2, 3, 4, 5, 6],
    stats: [
      { value: 42, label: "Opportunities flagged (avg.)" },
      { value: 14, label: "Quick wins in first 90 days" },
      { value: 3.4, suffix: "×", label: "Projected ROI on roadmap" },
    ],
  },
];

// Six industries
export const INDUSTRIES = [
  {
    name: "Hospitals",
    icon: "Building2",
    blurb: "Multispecialty & specialty, operational excellence, NABH readiness and leadership.",
  },
  {
    name: "IVF & Fertility Clinics",
    icon: "Sparkles",
    blurb: "Cycle analytics, conversion optimisation and ISAR/ESHRE-aligned reporting.",
  },
  {
    name: "Diagnostic Chains",
    icon: "Microscope",
    blurb: "Throughput, TAT reduction and quality indicator monitoring at scale.",
  },
  {
    name: "Wellness Organizations",
    icon: "Leaf",
    blurb: "Service design, customer centricity and experience benchmarking.",
  },
  {
    name: "Healthcare Startups",
    icon: "Rocket",
    blurb: "Operating model design, KPI architecture and scale-up readiness.",
  },
  {
    name: "Pharmaceutical Companies",
    icon: "FlaskConical",
    blurb: "Capability building, behavioural training and field-force excellence.",
  },
];

export const ENGAGEMENT_MODELS = [
  { title: "Diagnostic Assessment", body: "A focused baseline study of patient experience, operations and culture." },
  { title: "Transformation Roadmap", body: "Strategic blueprint translating insight into prioritised, measurable change." },
  { title: "Capability Building Programs", body: "Structured learning journeys for leaders, managers and frontline staff." },
  { title: "Retainer Consulting", body: "Ongoing advisory for quality, operations and patient experience leadership." },
  { title: "Analytics Support", body: "Embedded analytics partnership for KPIs, dashboards and statistical rigor." },
  { title: "Long-Term Partnership", body: "End-to-end transformation across multiple cycles and outcomes." },
];

// Business impact
export const IMPACT = [
  { stat: "+38%", label: "Improvement in patient satisfaction" },
  { stat: "+25%", label: "Operational efficiency gains" },
  { stat: "20–40%", label: "Reduction in patient complaints" },
  { stat: "↑ NABH", label: "Stronger quality performance" },
  { stat: "+45%", label: "Stronger leadership capability" },
  { stat: "3×", label: "Faster data-driven decisions" },
];

// Why EVARA, 6 differentiators
export const WHY_EVARA = [
  {
    title: "Healthcare-focused expertise",
    body: "Built by clinicians, analysts and operators with deep healthcare DNA, not generalist consultants.",
    icon: "Stethoscope",
  },
  {
    title: "Data-driven approach",
    body: "Every recommendation is grounded in statistically validated baselines and outcome metrics.",
    icon: "BarChart3",
  },
  {
    title: "Customized solutions",
    body: "Frameworks are tailored to your organisation, specialty mix and stage of maturity.",
    icon: "Settings2",
  },
  {
    title: "Measurable outcomes",
    body: "We agree the KPIs before we begin, and we track them through to sustained change.",
    icon: "Target",
  },
  {
    title: "End-to-end implementation",
    body: "We do not stop at recommendations. We walk alongside through pilot, scale and sustain.",
    icon: "Workflow",
  },
  {
    title: "Sustainable capability",
    body: "Engagements are designed to leave behind capability, not dependency, your team owns it next time.",
    icon: "Sprout",
  },
];

export const TEAM = [
  {
    name: "Dr. Monu Jain, PhD",
    role: "Healthcare Operations & Customer Experience Leader",
    bio: "PhD with 17+ years of experience in healthcare quality, accreditation, digital transformation and patient engagement. Specialises in NABH/JCI standards, clinical workflows, team leadership, scientific training and customer experience, helping healthcare organisations deliver exceptional patient experiences alongside operational excellence.",
    image:
      "https://customer-assets.emergentagent.com/job_wellness-hub-1604/artifacts/o8h2vu7j_WhatsApp%20Image%202026-06-15%20at%204.49.27%20PM.jpeg",
  },
  {
    name: "Manroop Singh",
    role: "Head of Strategic Partnerships",
    bio: "17+ years building strategic relationships and driving transformational growth across industries. At EVARA, leads collaborations with healthcare organisations and ecosystem partners, translating vision into action through a relationship-first approach that advances patient experience, quality and workforce capability.",
    image:
      "https://customer-assets.emergentagent.com/job_wellness-hub-1604/artifacts/3p5dbfoi_WhatsApp%20Image%202026-06-14%20at%2012.00.59%20PM.jpeg",
  },
  {
    name: "Ms. Shalini Sachdeva",
    role: "Leadership & Communication Excellence Expert",
    bio: "Two decades of professional experience in leadership, behavioural sciences and communication excellence. Drives capability building and culture transformation.",
    image: null,
    initials: "SS",
  },
  {
    name: "Ms. Sahana Chandrappa",
    role: "Biostatistician & Healthcare Analytics Professional",
    bio: "3+ years of experience in clinical research, IVF analytics and healthcare reporting. Brings data intelligence and analytical rigor to every engagement.",
    image: "/team/sahana_blurred.jpg",
  },
];

export const TIME_SLOTS = [
  "09:30 AM",
  "10:30 AM",
  "11:30 AM",
  "12:30 PM",
  "02:30 PM",
  "03:30 PM",
  "04:30 PM",
  "05:30 PM",
];

export const SERVICE_OPTIONS = [
  "Healthcare Transformation & Operational Excellence",
  "Clinical & Business Analytics",
  "Quality & Accreditation Readiness",
  "Leadership & Capability Development",
  "Patient Experience Improvement",
  "Performance Dashboards & Decision Support",
  "Operational Assessment",
  "Other / Not Sure",
];

export const OPERATIONAL_ASSESSMENT = {
  tagline: "Optimize. Transform. Excel.",
  intro:
    "Every organization has opportunities to improve efficiency, quality, compliance, and customer experience. EVARA's Operational Assessment provides a structured evaluation of your current operations, helping identify strengths, bottlenecks, process inefficiencies, compliance gaps, and opportunities for sustainable improvement.",
  promise:
    "From understanding your current state to implementing future-ready solutions, EVARA helps organizations build smarter, safer, and more efficient operations.",
  challenges: [
    "Increasing operational costs",
    "Process inefficiencies",
    "Inconsistent service delivery",
    "Customer complaints",
    "Compliance risks",
    "Low productivity",
    "Resource underutilization",
    "Lack of standardized processes",
    "Limited visibility into performance",
    "Challenges in scaling operations",
  ],
  flow: [
    "Understand",
    "Assess",
    "Analyze",
    "Identify Opportunities",
    "Recommend Solutions",
    "Implementation Roadmap",
    "Continuous Improvement",
  ],
  methodology: [
    {
      key: "discovery",
      title: "Discovery",
      icon: "Search",
      blurb: "We begin by understanding your organization.",
      items: [
        "Leadership discussions",
        "Business objective review",
        "Stakeholder interviews",
        "Existing process review",
        "Operational data collection",
        "Documentation review",
      ],
      deliverable: "Current State Understanding",
    },
    {
      key: "assessment",
      title: "Operational Assessment",
      icon: "ClipboardCheck",
      blurb: "Our consultants evaluate every operational function.",
      items: [
        "Organizational structure",
        "Operational workflow",
        "Process efficiency",
        "Service delivery",
        "Workforce utilization",
        "Resource management",
        "Customer experience",
        "Digital adoption",
        "Quality systems",
        "Governance & risk",
      ],
      deliverable: "Operational Assessment Report",
    },
    {
      key: "mapping",
      title: "Process Mapping",
      icon: "Workflow",
      blurb: "We document and evaluate existing workflows.",
      items: [
        "End-to-end workflows",
        "Approval processes",
        "Turnaround times",
        "Hand-offs",
        "Process bottlenecks",
        "Redundancies",
        "Automation opportunities",
      ],
      deliverable: "Process Maps & Workflow Analysis",
    },
    {
      key: "performance",
      title: "Performance Analysis",
      icon: "BarChart3",
      blurb: "We evaluate operational performance using measurable indicators.",
      items: [
        "Productivity",
        "Resource utilization",
        "Service quality",
        "Customer satisfaction",
        "Operational efficiency",
        "Compliance performance",
        "Cost optimization",
        "Turnaround time",
        "Capacity utilization",
      ],
      deliverable: "Performance Dashboard",
    },
    {
      key: "opportunities",
      title: "Improvement Opportunities",
      icon: "Lightbulb",
      blurb: "Based on the assessment, we identify opportunities for improvement.",
      items: [
        "Workflow redesign",
        "Process standardization",
        "Technology integration",
        "Workforce optimization",
        "Automation opportunities",
        "Cost reduction",
        "Service enhancement",
        "Governance improvements",
        "Risk mitigation",
      ],
      deliverable: "Opportunity Assessment Report",
    },
    {
      key: "roadmap",
      title: "Transformation Roadmap",
      icon: "Route",
      blurb: "We provide a practical implementation plan.",
      items: [
        "Priority initiatives",
        "Quick wins",
        "Medium-term improvements",
        "Long-term transformation",
        "Resource requirements",
        "Timeline & ownership matrix",
        "Success metrics",
      ],
      deliverable: "Operational Transformation Roadmap",
    },
  ],
  assessAreas: [
    {
      name: "People",
      icon: "Users",
      items: [
        "Organization structure",
        "Roles & responsibilities",
        "Workforce capability",
        "Training needs",
        "Productivity",
        "Skill assessment",
      ],
    },
    {
      name: "Processes",
      icon: "Workflow",
      items: [
        "Standard operating procedures",
        "Workflow efficiency",
        "Documentation",
        "Process consistency",
        "Escalation mechanisms",
        "Decision-making",
      ],
    },
    {
      name: "Technology",
      icon: "Cpu",
      items: [
        "Digital maturity",
        "Software utilization",
        "System integration",
        "Reporting capabilities",
        "Automation opportunities",
        "Data management",
      ],
    },
    {
      name: "Quality",
      icon: "BadgeCheck",
      items: [
        "Quality assurance",
        "Service standards",
        "Audit readiness",
        "Continuous improvement",
        "Performance monitoring",
        "Customer feedback management",
      ],
    },
    {
      name: "Governance",
      icon: "ShieldCheck",
      items: [
        "Policies",
        "Compliance",
        "Risk management",
        "Accountability",
        "Reporting structure",
        "Performance reviews",
      ],
    },
  ],
  deliverables: [
    "Executive Summary",
    "Current State Assessment",
    "Process Maps",
    "Operational Scorecard",
    "Risk Register",
    "Improvement Opportunity Matrix",
    "Priority Action Plan",
    "Transformation Roadmap",
    "KPI Dashboard",
    "Implementation Recommendations",
  ],
  benefits: [
    "Enhanced operational efficiency",
    "Standardized workflows",
    "Improved customer experience",
    "Better resource utilization",
    "Stronger governance",
    "Reduced operational risks",
    "Increased productivity",
    "Better decision-making through data",
    "Scalable operational processes",
    "Sustainable performance improvements",
  ],
  glance: [
    { phase: "Discovery", activities: "Stakeholder interviews, document review", deliverable: "Current State Summary" },
    { phase: "Assessment", activities: "Operational evaluation", deliverable: "Assessment Report" },
    { phase: "Process Mapping", activities: "Workflow analysis", deliverable: "Process Maps" },
    { phase: "Analysis", activities: "Performance review", deliverable: "Operational Scorecard" },
    { phase: "Recommendations", activities: "Improvement planning", deliverable: "Opportunity Matrix" },
    { phase: "Roadmap", activities: "Implementation planning", deliverable: "Transformation Roadmap" },
  ],
  whyEvara: [
    "Experienced multidisciplinary consultants",
    "Practical, evidence-based recommendations",
    "Industry-specific expertise",
    "Data-driven operational insights",
    "Customized improvement strategies",
    "End-to-end implementation support",
    "Focus on measurable business outcomes",
    "Commitment to continuous improvement",
  ],
};

export const IMAGES = {
  hero:
    "https://images.pexels.com/photos/33812025/pexels-photo-33812025.jpeg?auto=compress&cs=tinysrgb&w=1600",
  framework:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&w=1400&q=80",
  services:
    "https://images.unsplash.com/photo-1752835262883-975a5f0a2950?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80",
  consultation:
    "https://images.pexels.com/photos/5452228/pexels-photo-5452228.jpeg?auto=compress&cs=tinysrgb&w=1200",
};
