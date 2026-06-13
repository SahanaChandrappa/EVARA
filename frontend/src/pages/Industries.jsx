import React from "react";
import { Link } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "@/data/evara";

const INDUSTRY_DETAILS = {
  "IVF Centres": "End-to-end transformation for fertility chains — cycle analytics, embryology KPIs, patient journey design, NARI/ISAR/ESHRE-aligned reporting.",
  "Fertility Clinics": "Counselling excellence, conversion optimisation and patient experience programs tailored for boutique fertility practices.",
  "Multispecialty Hospitals": "OPD, IPD, Emergency and Discharge journey redesign, NABH readiness, and leadership development.",
  "Specialty Hospitals": "Service-line specific operational excellence, clinical audits and outcome measurement frameworks.",
  "Diagnostic Chains": "Throughput optimisation, TAT reduction, patient experience and quality indicator monitoring.",
  "Wellness Centres": "Service design, customer centricity training and experience benchmarking for wellness brands.",
  "Healthcare Startups": "Operating model design, KPI architecture and scale-up readiness for high-growth healthcare ventures.",
  "Medical Device Companies": "Clinical evidence strategy, training academies and field excellence programs.",
  "Pharmaceutical Organizations": "Capability building, behavioural training and field-force excellence programs.",
};

export default function Industries() {
  return (
    <SiteLayout>
      <section className="section-pad" data-testid="industries-hero">
        <div className="max-w-6xl mx-auto">
          <div className="eyebrow">Industries we serve</div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl mt-5 leading-[1.05]">
            Built for healthcare — <span className="text-[var(--evara-primary)]">across the spectrum.</span>
          </h1>
          <p className="mt-7 text-lg text-[var(--evara-text-2)] max-w-3xl leading-relaxed">
            From single-specialty IVF centres to multi-location hospital networks, EVARA’s methodology adapts to the realities of each context — clinical, cultural and commercial.
          </p>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-5">
          {INDUSTRIES.map((ind, i) => (
            <div key={ind} className="card-evara p-7 flex flex-col" data-testid={`industry-card-${i}`}>
              <div className="flex items-baseline justify-between">
                <div className="eyebrow">0{i + 1}</div>
                <span className="text-xs text-[var(--evara-muted)]">Sector</span>
              </div>
              <h3 className="font-serif text-2xl mt-3 text-[var(--evara-primary)]">{ind}</h3>
              <p className="mt-3 text-sm text-[var(--evara-text-2)] leading-relaxed">
                {INDUSTRY_DETAILS[ind]}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="max-w-6xl mx-auto card-evara p-10 md:p-14 flex flex-col md:flex-row gap-8 items-center justify-between">
          <div>
            <div className="eyebrow">Not sure where you fit?</div>
            <h3 className="font-serif text-2xl md:text-4xl mt-3 leading-tight">
              Let’s map the right approach for your organisation.
            </h3>
          </div>
          <Link to="/book" className="btn-primary" data-testid="industries-book-btn">
            Book a Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
