import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";

import SiteLayout from "@/components/SiteLayout";
import Icon from "@/components/Icon";
import { useReveal } from "@/hooks/useReveal";
import { ServiceDashboardPreview, ServiceDashboardModal } from "@/components/ServiceDashboard";
import {
  EVARA,
  HETS_PHASES,
  SERVICES,
  INDUSTRIES,
  IMPACT,
  WHY_EVARA,
} from "@/data/evara";

function Eyebrow({ children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="dot" />
      <span className="eyebrow">{children}</span>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-sage-gradient bg-hero-watermark" data-testid="hero-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-20 md:pt-28 md:pb-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 relative z-10">
            <div className="fade-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs uppercase tracking-[0.18em] font-semibold" data-testid="hero-eyebrow">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--evara-sage)]" />
              <span style={{ color: "var(--evara-primary)" }}>Ever Growing Excellence</span>
            </div>

            <h1 className="font-serif fade-up delay-1 mt-7 text-5xl sm:text-6xl lg:text-[5.4rem] leading-[0.98] tracking-tighter text-[var(--evara-text)]">
              Empowering<br />Healthcare<br />
              <span className="inline-block text-[var(--evara-primary)]">Through Excellence.</span>
            </h1>

            <p className="fade-up delay-2 mt-8 text-base md:text-lg text-[var(--evara-text-2)] max-w-2xl leading-relaxed">
              {EVARA.heroSubhead}
            </p>

            <div className="fade-up delay-3 mt-9 flex flex-wrap items-center gap-4">
              <Link to="/services" className="btn-primary text-base" data-testid="hero-services-btn">
                Explore Services <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn-secondary text-base" data-testid="hero-contact-btn">
                Contact Us
              </Link>
            </div>

            <div className="fade-up delay-4 mt-12 flex items-center gap-5">
              <div className="flex -space-x-3">
                <span className="w-9 h-9 rounded-full bg-[var(--evara-mint)] border-2 border-white" />
                <span className="w-9 h-9 rounded-full bg-[var(--evara-sage-2)] border-2 border-white" />
                <span className="w-9 h-9 rounded-full bg-[var(--evara-sage)] border-2 border-white" />
              </div>
              <div className="text-xs text-[var(--evara-text-2)] leading-snug">
                <div className="font-semibold text-[var(--evara-primary)]">From assessment to implementation.</div>
                <div>A senior team. Six-step transformation framework. Measurable outcomes.</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 fade-up delay-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-6">
                <div className="eyebrow">Sectors</div>
                <div className="font-serif text-5xl mt-3 text-[var(--evara-primary)]">6+</div>
                <div className="text-xs text-[var(--evara-text-2)] mt-2 leading-snug">Healthcare verticals, hospitals to startups.</div>
              </div>
              <div className="glass-card p-6 mt-6">
                <div className="eyebrow">Framework</div>
                <div className="font-serif text-5xl mt-3 text-[var(--evara-primary)]">6</div>
                <div className="text-xs text-[var(--evara-text-2)] mt-2 leading-snug">Steps from Analyze to Sustain.</div>
              </div>
              <div className="glass-card p-6">
                <div className="eyebrow">Outcomes</div>
                <div className="font-serif text-5xl mt-3 text-[var(--evara-primary)]">20–40%</div>
                <div className="text-xs text-[var(--evara-text-2)] mt-2 leading-snug">Reduction in patient complaints.</div>
              </div>
              <div className="glass-card p-6 mt-6">
                <div className="eyebrow">Approach</div>
                <div className="font-serif text-3xl mt-3 text-[var(--evara-primary)] leading-tight">End-to-end</div>
                <div className="text-xs text-[var(--evara-text-2)] mt-2 leading-snug">Strategy → implementation → sustained change.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="section-pad" data-testid="about-section">
      <div className="max-w-6xl mx-auto reveal">
        <Eyebrow>About EVARA</Eyebrow>
        <div className="grid md:grid-cols-12 gap-12 mt-6 items-start">
          <h2 className="md:col-span-5 font-serif text-3xl md:text-5xl leading-tight text-[var(--evara-text)]">
            Healthcare transformation, from <em className="not-italic text-[var(--evara-primary)] font-medium">assessment to implementation.</em>
          </h2>
          <div className="md:col-span-7">
            <p className="text-[var(--evara-text-2)] leading-relaxed text-base md:text-lg">
              {EVARA.about}
            </p>
            <p className="mt-5 text-[var(--evara-text-2)] leading-relaxed">
              We turn data, training and quality initiatives into measurable, sustainable improvement, partnering with healthcare leaders from baseline assessment through implementation and culture change.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link to="/about" className="btn-secondary" data-testid="about-more-btn">
                More about EVARA <ArrowRight size={16} />
              </Link>
              <Link to="/framework" className="hairline-link text-sm font-semibold uppercase tracking-[0.14em] self-center" data-testid="about-framework-link">
                See the framework
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FrameworkTimeline() {
  return (
    <section className="section-pad bg-soft-sage" data-testid="framework-section">
      <div className="max-w-7xl mx-auto reveal">
        <div className="grid md:grid-cols-12 gap-10 items-end mb-14">
          <div className="md:col-span-7">
            <Eyebrow>Transformation Framework</Eyebrow>
            <h2 className="font-serif text-3xl md:text-5xl mt-5 leading-tight">
              Six structured steps. <em className="not-italic text-[var(--evara-primary)] font-medium">from data to durable change.</em>
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-[var(--evara-text-2)] leading-relaxed">
              EVARA’s six-phase methodology converts healthcare data into measurable, sustained transformation, across people, process and patient experience.
            </p>
          </div>
        </div>

        <div className="timeline-rail grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {HETS_PHASES.map((p, i) => (
            <div key={p.num} className="timeline-step text-center" data-testid={`framework-step-${i}`}>
              <div className="flex flex-col items-center">
                <span className="timeline-node">
                  <Icon name={p.icon} size={16} />
                </span>
              </div>
              <div className="eyebrow mt-4" style={{ color: "var(--evara-sage)" }}>Step {p.num}</div>
              <div className="font-serif text-2xl text-[var(--evara-primary)] mt-1">{p.title}</div>
              <p className="text-xs md:text-sm text-[var(--evara-text-2)] mt-2 leading-relaxed">{p.summary}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link to="/framework" className="btn-secondary" data-testid="framework-detail-btn">
            Explore the full framework <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="section-pad" data-testid="services-section">
      <div className="max-w-7xl mx-auto reveal">
        <div className="grid md:grid-cols-12 gap-10 mb-14 items-end">
          <div className="md:col-span-6">
            <Eyebrow>Core Services</Eyebrow>
            <h2 className="font-serif text-3xl md:text-5xl mt-5 leading-tight">
              Seven practice areas. <em className="not-italic text-[var(--evara-primary)] font-medium">One outcome.</em>
            </h2>
          </div>
          <div className="md:col-span-6">
            <p className="text-[var(--evara-text-2)] leading-relaxed">
              From operational excellence to leadership development, engage one practice or combine all seven for end-to-end transformation.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <Link
              key={s.key}
              to="/services"
              className="card-evara p-7 flex flex-col group"
              data-testid={`service-card-${s.key}`}
            >
              <div className="icon-chip">
                <Icon name={s.icon} size={20} />
              </div>
              <div className="eyebrow mt-5">Practice · 0{i + 1}</div>
              <h3 className="font-serif text-2xl mt-2 text-[var(--evara-primary)] leading-snug">{s.title}</h3>
              <p className="text-sm mt-3 text-[var(--evara-text-2)] leading-relaxed flex-1">{s.blurb}</p>
              <div className="mt-6 text-xs uppercase tracking-[0.16em] font-semibold text-[var(--evara-primary)] flex items-center gap-2 group-hover:gap-3 transition-all">
                Explore <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function SampleDashboards() {
  const showcaseKeys = ["analytics", "quality", "experience", "dashboards"];
  const items = SERVICES.filter((s) => showcaseKeys.includes(s.key));
  const [activeKey, setActiveKey] = React.useState(items[0]?.key);
  const [modalOpen, setModalOpen] = React.useState(false);
  const active = items.find((s) => s.key === activeKey) || items[0];

  return (
    <section className="section-pad bg-soft-sage" data-testid="sample-dashboards-section">
      <div className="max-w-7xl mx-auto reveal">
        <div className="grid md:grid-cols-12 gap-10 mb-10 items-end">
          <div className="md:col-span-7">
            <Eyebrow>Sample dashboards</Eyebrow>
            <h2 className="font-serif text-3xl md:text-5xl mt-5 leading-tight">
              See the signal, <em className="not-italic text-[var(--evara-primary)] font-medium">not just the slide.</em>
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-[var(--evara-text-2)] leading-relaxed">
              Every EVARA engagement leaves behind decision-grade dashboards. Preview illustrative examples across our practices, wired to KPIs your leadership team actually acts on.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Sample dashboards">
          {items.map((s) => {
            const selected = s.key === activeKey;
            return (
              <button
                key={s.key}
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveKey(s.key)}
                className={
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold border transition-all " +
                  (selected
                    ? "bg-[var(--evara-primary)] text-white border-[var(--evara-primary)]"
                    : "bg-white text-[var(--evara-text)] border-[var(--evara-border)] hover:border-[var(--evara-sage)]")
                }
                data-testid={`home-dashboard-tab-${s.key}`}
              >
                <Icon name={s.icon} size={14} />
                {s.title.split("&")[0].trim().split(" ").slice(0, 3).join(" ")}
              </button>
            );
          })}
        </div>

        <div className="card-evara p-6 md:p-8">
          <ServiceDashboardPreview
            serviceKey={active.key}
            serviceTitle={active.title}
            onOpen={() => setModalOpen(true)}
          />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[var(--evara-muted)] max-w-xl leading-relaxed">
              Numbers are illustrative. Your dashboard is shaped around your systems, specialty mix and leadership cadence.
            </p>
            <Link to={`/services?practice=${active.key}`} className="btn-secondary" data-testid={`home-dashboard-explore-${active.key}`}>
              Explore this practice <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
      <ServiceDashboardModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        serviceKey={active.key}
        serviceTitle={active.title}
      />
    </section>
  );
}

function WhoWeServe() {
  return (
    <section className="section-pad bg-mint-tint" data-testid="industries-section">
      <div className="max-w-7xl mx-auto reveal">
        <div className="grid md:grid-cols-12 gap-10 items-end mb-12">
          <div className="md:col-span-6">
            <Eyebrow>Who We Serve</Eyebrow>
            <h2 className="font-serif text-3xl md:text-5xl mt-5 leading-tight">
              Built for healthcare. <em className="not-italic text-[var(--evara-primary)] font-medium">across the spectrum.</em>
            </h2>
          </div>
          <div className="md:col-span-6">
            <p className="text-[var(--evara-text-2)] leading-relaxed">
              From single-specialty IVF centres to multi-specialty hospital networks and high-growth healthcare startups, we adapt to your clinical, cultural and commercial reality.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {INDUSTRIES.map((ind, i) => (
            <div key={ind.name} className="glass-card p-6 flex flex-col" data-testid={`industry-card-${i}`}>
              <div className="icon-chip">
                <Icon name={ind.icon} size={20} />
              </div>
              <h3 className="font-serif text-xl md:text-2xl mt-5 text-[var(--evara-primary)]">{ind.name}</h3>
              <p className="text-sm mt-2 text-[var(--evara-text-2)] leading-relaxed">{ind.blurb}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ImpactSection() {
  return (
    <section className="section-pad" data-testid="impact-section">
      <div className="max-w-7xl mx-auto reveal">
        <div className="grid md:grid-cols-12 gap-10 items-end mb-14">
          <div className="md:col-span-7">
            <Eyebrow>Business Impact</Eyebrow>
            <h2 className="font-serif text-3xl md:text-5xl mt-5 leading-tight">
              Measurable outcomes. <em className="not-italic text-[var(--evara-primary)] font-medium">agreed before scope.</em>
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-[var(--evara-text-2)] leading-relaxed">
              Every EVARA engagement begins with clearly defined KPIs. These are the kinds of impact our methodology consistently produces.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {IMPACT.map((o, i) => (
            <div key={o.label} className="card-evara p-7 flex flex-col" data-testid={`impact-card-${i}`}>
              <div className="font-serif text-5xl md:text-6xl text-[var(--evara-primary)] leading-none">
                {o.stat}
              </div>
              <div className="mt-5 h-[1px] w-12 bg-[var(--evara-mint)]" />
              <p className="mt-4 text-sm text-[var(--evara-text-2)] leading-relaxed">{o.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 glass-card p-7 md:p-10 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <Quote size={28} className="text-[var(--evara-sage)] shrink-0 mt-1" />
            <p className="font-serif text-xl md:text-2xl text-[var(--evara-text)] leading-snug">
              “We do not merely conduct training programs. We analyse, advise, build capabilities and transform.”
            </p>
          </div>
          <div className="text-xs uppercase tracking-[0.16em] font-semibold text-[var(--evara-primary)]">
            The EVARA Promise
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyEvara() {
  return (
    <section className="section-pad bg-soft-sage" data-testid="why-section">
      <div className="max-w-7xl mx-auto reveal">
        <div className="grid md:grid-cols-12 gap-10 items-end mb-14">
          <div className="md:col-span-6">
            <Eyebrow>Why EVARA</Eyebrow>
            <h2 className="font-serif text-3xl md:text-5xl mt-5 leading-tight">
              Six reasons leaders choose us <em className="not-italic text-[var(--evara-primary)] font-medium">again and again.</em>
            </h2>
          </div>
          <div className="md:col-span-6">
            <p className="text-[var(--evara-text-2)] leading-relaxed">
              EVARA is not a generic management-consulting firm. We bring healthcare-specific expertise, analytical rigor and an implementation mindset to every engagement.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {WHY_EVARA.map((w, i) => (
            <div key={w.title} className="card-evara p-7 flex gap-5 items-start" data-testid={`why-card-${i}`}>
              <div className="icon-chip shrink-0">
                <Icon name={w.icon} size={20} />
              </div>
              <div>
                <div className="eyebrow">0{i + 1}</div>
                <h3 className="font-serif text-xl md:text-2xl mt-2 text-[var(--evara-primary)]">{w.title}</h3>
                <p className="text-sm mt-2 text-[var(--evara-text-2)] leading-relaxed">{w.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="section-pad" data-testid="final-cta">
      <div className="max-w-6xl mx-auto glass-card p-10 md:p-16 grid md:grid-cols-12 gap-10 items-center reveal">
        <div className="md:col-span-8">
          <Eyebrow>Let’s talk</Eyebrow>
          <h3 className="font-serif text-3xl md:text-5xl mt-4 leading-tight">
            Discuss your transformation goals <em className="not-italic text-[var(--evara-primary)] font-medium">with EVARA.</em>
          </h3>
          <p className="mt-5 text-[var(--evara-text-2)] max-w-2xl">
            A 30-minute discovery call to understand your priorities and identify where EVARA can add the most value. No deck. No obligation.
          </p>
        </div>
        <div className="md:col-span-4 flex md:justify-end">
          <Link to="/book" className="btn-primary" data-testid="final-cta-book-btn">
            Schedule a Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useReveal();
  return (
    <SiteLayout>
      <Hero />
      <AboutSection />
      <FrameworkTimeline />
      <ServicesSection />
      <SampleDashboards />
      <WhoWeServe />
      <ImpactSection />
      <FinalCTA />
    </SiteLayout>
  );
}
