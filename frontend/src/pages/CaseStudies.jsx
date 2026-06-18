import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Activity, Building2, BadgeCheck, Rocket } from "lucide-react";

import SiteLayout from "@/components/SiteLayout";

const CASES = [
  {
    to: "/case-studies/ivf",
    eyebrow: "Clinical Analytics · Performance Dashboards",
    sector: "IVF & Fertility · 4-Centre Network",
    title:
      "From unstructured EMR data to a live multi-centre IVF analytics platform — driving an 18% lift in clinical pregnancy rates.",
    stat: "+18%",
    statLabel: "Clinical pregnancy rate",
    icon: Activity,
  },
  {
    to: "/case-studies/hospital",
    eyebrow: "Healthcare Transformation · Patient Experience",
    sector: "Multispecialty Hospital · 350 Beds",
    title:
      "Cutting OPD wait times by 38% and rebuilding patient trust at a 350-bed multispecialty hospital.",
    stat: "−38%",
    statLabel: "OPD wait time",
    icon: Building2,
  },
  {
    to: "/case-studies/nabh",
    eyebrow: "Quality & Accreditation · Leadership Development",
    sector: "Diagnostic Chain · 12 sites · Maharashtra",
    title:
      "NABH accreditation across 12 sites in 9 months — after two previously failed attempts.",
    stat: "12/12",
    statLabel: "Sites accredited",
    icon: BadgeCheck,
  },
  {
    to: "/case-studies/startup",
    eyebrow: "Leadership Development · Performance Dashboards",
    sector: "Home-care Startup · Series A · 14 cities",
    title:
      "Building a performance culture and decision-grade reporting for a rapidly scaling home-care brand.",
    stat: "Series B",
    statLabel: "Raised post-engagement",
    icon: Rocket,
  },
];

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
            A look inside how EVARA partners with healthcare leaders — from baseline assessment to live dashboards and sustained transformation. Open any case study to explore the data behind the result.
          </p>
        </div>
      </section>

      <section className="section-pad pt-16" data-testid="case-studies-list">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          {CASES.map((c, i) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.to}
                to={c.to}
                className="card-evara p-8 md:p-10 flex flex-col group"
                data-testid={`case-study-card-${i}`}
              >
                <div className="flex items-start justify-between">
                  <div className="icon-chip">
                    <Icon size={20} />
                  </div>
                  <div className="text-right">
                    <div className="font-serif text-4xl text-[var(--evara-primary)] leading-none">{c.stat}</div>
                    <div className="text-[10px] uppercase tracking-[0.14em] text-[var(--evara-text-2)] mt-1">{c.statLabel}</div>
                  </div>
                </div>

                <div className="eyebrow mt-7">{c.eyebrow}</div>
                <div className="text-xs uppercase tracking-[0.14em] text-[var(--evara-text-2)] mt-2">{c.sector}</div>
                <h3 className="font-serif text-2xl md:text-3xl mt-4 text-[var(--evara-text)] leading-snug">
                  {c.title}
                </h3>

                <div className="mt-8 text-xs uppercase tracking-[0.16em] font-semibold text-[var(--evara-primary)] flex items-center gap-2 group-hover:gap-3 transition-all">
                  Read case study <ArrowRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section-pad pt-16" data-testid="case-studies-cta">
        <div className="max-w-6xl mx-auto glass-card p-10 md:p-14 flex flex-col md:flex-row gap-8 items-center justify-between">
          <div>
            <div className="eyebrow">Let’s talk</div>
            <h2 className="font-serif text-3xl md:text-5xl mt-4 leading-tight">
              Interested in working with EVARA?
            </h2>
            <p className="mt-4 text-[var(--evara-text-2)] max-w-xl leading-relaxed">
              Every engagement is tailored to your organisation’s clinical, operational and commercial reality.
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
