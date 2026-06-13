import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, BarChart3, Users, GraduationCap } from "lucide-react";
import Marquee from "react-fast-marquee";

import SiteLayout from "@/components/SiteLayout";
import {
  EVARA,
  HETS_PHASES,
  SERVICES,
  INDUSTRIES,
  OUTCOMES,
} from "@/data/evara";

const SERVICE_ICONS = {
  consulting: ShieldCheck,
  analytics: BarChart3,
  quality: Users,
  academy: GraduationCap,
};

function Eyebrow({ children, light = false, testId }) {
  return (
    <div className="flex items-center gap-3" data-testid={testId}>
      <span className="dot" style={light ? { background: "#C2CCC2" } : undefined} />
      <span className="eyebrow" style={light ? { color: "#C2CCC2" } : undefined}>
        {children}
      </span>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-white" data-testid="hero-section">
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 50% at 50% 0%, rgba(199,214,168,0.35), transparent 60%), radial-gradient(ellipse 50% 40% at 100% 100%, rgba(35,77,46,0.06), transparent 60%), radial-gradient(ellipse 50% 40% at 0% 100%, rgba(143,167,110,0.10), transparent 60%)",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-10 pt-20 pb-24 md:pt-28 md:pb-32 text-center">
        <div className="fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--evara-border)] bg-white text-xs uppercase tracking-[0.16em] font-semibold text-[var(--evara-primary)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--evara-pista-deep)]" />
            Healthcare Transformation · India
          </div>
        </div>

        <h1 className="font-display fade-up delay-1 mt-8 text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.02] text-[var(--evara-text)]">
          Empowering Healthcare<br />
          <span className="text-[var(--evara-primary)]">Through Excellence.</span>
        </h1>

        <p className="fade-up delay-2 mt-8 text-lg md:text-xl text-[var(--evara-text-2)] max-w-3xl mx-auto leading-relaxed">
          EVARA partners with hospitals, IVF centres and healthcare organisations across India to build measurably better care — through data-driven insights, capability building and sustainable transformation.
        </p>
        <p className="fade-up delay-2 mt-4 text-base md:text-lg text-[var(--evara-text-2)] max-w-2xl mx-auto leading-relaxed">
          Analyse, diagnose, design, implement, train and sustain — the EVARA way.
        </p>

        <div className="fade-up delay-3 mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link to="/book" className="btn-primary text-base px-9 py-3.5" data-testid="hero-book-consultation-btn">
            Book a Consultation <ArrowRight size={18} />
          </Link>
          <Link to="/services" className="btn-secondary text-base px-9 py-3.5" data-testid="hero-services-btn">
            Explore Services
          </Link>
        </div>

        <div className="fade-up delay-4 mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-left md:text-center border-l-2 md:border-l-0 md:border-t-2 border-[var(--evara-pista-2)] pl-4 md:pl-0 md:pt-4">
            <div className="font-display text-3xl md:text-4xl font-bold text-[var(--evara-primary)]">9</div>
            <div className="text-xs text-[var(--evara-text-2)] mt-1 uppercase tracking-[0.12em] font-semibold">Sectors served</div>
          </div>
          <div className="text-left md:text-center border-l-2 md:border-l-0 md:border-t-2 border-[var(--evara-pista-2)] pl-4 md:pl-0 md:pt-4">
            <div className="font-display text-3xl md:text-4xl font-bold text-[var(--evara-primary)]">4</div>
            <div className="text-xs text-[var(--evara-text-2)] mt-1 uppercase tracking-[0.12em] font-semibold">HETS phases</div>
          </div>
          <div className="text-left md:text-center border-l-2 md:border-l-0 md:border-t-2 border-[var(--evara-pista-2)] pl-4 md:pl-0 md:pt-4">
            <div className="font-display text-3xl md:text-4xl font-bold text-[var(--evara-primary)]">6</div>
            <div className="text-xs text-[var(--evara-text-2)] mt-1 uppercase tracking-[0.12em] font-semibold">Engagement models</div>
          </div>
          <div className="text-left md:text-center border-l-2 md:border-l-0 md:border-t-2 border-[var(--evara-pista-2)] pl-4 md:pl-0 md:pt-4">
            <div className="font-display text-3xl md:text-4xl font-bold text-[var(--evara-primary)]">20–40%</div>
            <div className="text-xs text-[var(--evara-text-2)] mt-1 uppercase tracking-[0.12em] font-semibold">Complaint reduction</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section className="bg-pista-soft py-8 border-y border-[var(--evara-border)]" data-testid="industries-ribbon">
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-3">
        <div className="eyebrow text-pista-deep">Trusted across healthcare</div>
      </div>
      <Marquee gradient={false} speed={28} pauseOnHover>
        {INDUSTRIES.concat(INDUSTRIES).map((ind, i) => (
          <span
            key={i}
            className="font-serif text-xl md:text-2xl text-[var(--evara-text)] mx-10"
            data-testid={`industry-ribbon-${i}`}
          >
            {ind} <span className="text-[var(--evara-pista-deep)] mx-3">·</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}

function AboutTeaser() {
  return (
    <section className="section-pad" data-testid="about-teaser">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-5">
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="font-display font-bold text-3xl md:text-5xl mt-5 leading-tight text-[var(--evara-text)]">
            A senior team. A clear methodology. <span className="text-[var(--evara-primary)]">Outcomes you can measure.</span>
          </h2>
        </div>
        <div className="md:col-span-7">
          <p className="text-[var(--evara-text-2)] leading-relaxed text-base md:text-lg">
            EVARA is not a generic consulting firm. We are a small, senior team that pairs deep healthcare domain expertise with rigorous analytics. Every engagement is custom-built, measured against clear KPIs, and designed to leave behind capability — not just decks.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/about" className="btn-secondary" data-testid="about-teaser-btn">
              About EVARA <ArrowRight size={16} />
            </Link>
            <Link to="/framework" className="hairline-link self-center text-sm font-semibold uppercase tracking-[0.14em]" data-testid="about-teaser-framework-link">
              Read our framework
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesOverview() {
  return (
    <section className="section-pad bg-pista-soft border-y border-[var(--evara-border)]" data-testid="services-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 mb-12 items-end">
          <div className="md:col-span-6">
            <Eyebrow>What we do</Eyebrow>
            <h2 className="font-display font-bold text-3xl md:text-5xl mt-5 leading-tight">Four practice areas, <span className="text-[var(--evara-primary)]">one objective.</span></h2>
          </div>
          <div className="md:col-span-6">
            <p className="text-[var(--evara-text-2)] leading-relaxed">
              Engage one practice for a focused problem, or combine all four for an end-to-end transformation under the HETS framework.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s, i) => {
            const Icon = SERVICE_ICONS[s.key];
            return (
              <Link
                key={s.key}
                to="/services"
                className="card-evara p-7 flex flex-col group"
                data-testid={`service-card-${s.key}`}
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--evara-bg-3)] flex items-center justify-center text-[var(--evara-primary)] group-hover:bg-[var(--evara-primary)] group-hover:text-white transition-colors">
                  <Icon size={18} />
                </div>
                <div className="eyebrow mt-5">Practice · 0{i + 1}</div>
                <h3 className="font-serif text-xl mt-2 text-[var(--evara-primary)] leading-snug">{s.title}</h3>
                <p className="text-sm mt-3 text-[var(--evara-text-2)] leading-relaxed flex-1">{s.blurb}</p>
                <div className="mt-5 text-xs uppercase tracking-[0.14em] font-semibold text-[var(--evara-primary)] flex items-center gap-2">
                  Learn more <ArrowRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HETSTeaser() {
  return (
    <section className="section-pad" data-testid="hets-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 items-end mb-12">
          <div className="md:col-span-7">
            <Eyebrow>The HETS Framework</Eyebrow>
            <h2 className="font-display font-bold text-3xl md:text-5xl mt-5 leading-tight">
              Healthcare Excellence <span className="text-[var(--evara-primary)]">Transformation Suite.</span>
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-[var(--evara-text-2)] leading-relaxed">
              A four-phase methodology that converts assessment data into measurable, sustained change — from baseline diagnostics to cultural transformation.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {HETS_PHASES.map((p, i) => (
            <div key={p.num} className="card-evara p-6" data-testid={`hets-phase-${i}`}>
              <div className="font-serif text-4xl text-[var(--evara-pista-deep)]">{p.num}</div>
              <div className="font-serif text-lg mt-3 text-[var(--evara-primary)]">{p.title}</div>
              <p className="text-sm mt-2 text-[var(--evara-text-2)] leading-relaxed">{p.summary}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link to="/framework" className="btn-secondary" data-testid="hets-detail-btn">
            Read the full framework <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Outcomes() {
  return (
    <section className="section-pad bg-[var(--evara-primary)] text-white" data-testid="outcomes-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 items-end mb-14">
          <div className="md:col-span-7">
            <Eyebrow light>Expected outcomes</Eyebrow>
            <h2 className="font-display font-bold text-3xl md:text-5xl mt-5 leading-tight text-white">
              We agree the metrics before we <span className="text-[var(--evara-pista-2)]">agree the scope.</span>
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-white/70 leading-relaxed">
              Every engagement begins with clear, measurable targets. The numbers below are the kind of impact our methodology consistently produces across hospital, IVF and diagnostic engagements.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {OUTCOMES.map((o, i) => (
            <div key={o.label} className="rounded-2xl border border-white/15 p-6 hover:border-white/40 transition-colors" data-testid={`outcome-card-${i}`}>
              <div className="font-serif text-4xl md:text-5xl text-[var(--evara-pista)]">{o.stat}</div>
              <div className="mt-3 text-sm text-white/75">{o.label}</div>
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
      <div className="max-w-6xl mx-auto card-evara p-10 md:p-16 grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-8">
          <Eyebrow>Let’s talk</Eyebrow>
          <h3 className="font-display font-bold text-3xl md:text-5xl mt-4 leading-tight">
            Tell us about your hospital. <span className="text-[var(--evara-primary)]">We’ll bring the framework.</span>
          </h3>
          <p className="mt-5 text-[var(--evara-text-2)] max-w-2xl">
            A 30-minute discovery call to understand your priorities and explore where EVARA can add the most value. No deck, no obligation.
          </p>
        </div>
        <div className="md:col-span-4 flex md:justify-end">
          <Link to="/book" className="btn-primary" data-testid="final-cta-book-btn">
            Book a Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <SiteLayout>
      <Hero />
      <TrustStrip />
      <AboutTeaser />
      <ServicesOverview />
      <HETSTeaser />
      <Outcomes />
      <FinalCTA />
    </SiteLayout>
  );
}
