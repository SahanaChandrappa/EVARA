import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import Marquee from "react-fast-marquee";

import SiteLayout from "@/components/SiteLayout";
import {
  EVARA,
  HETS_PHASES,
  SERVICES,
  INDUSTRIES,
  OUTCOMES,
  TEAM,
  IMAGES,
  VALUES,
  ENGAGEMENT_MODELS,
} from "@/data/evara";

function Eyebrow({ children, testId }) {
  return (
    <div className="flex items-center gap-3" data-testid={testId}>
      <span className="dot" />
      <span className="eyebrow">{children}</span>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden" data-testid="hero-section">
      <div className="absolute inset-0 -z-10">
        <img
          src={IMAGES.hero}
          alt="Healthcare interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[var(--evara-bg)]/82" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 80% 10%, rgba(194,204,194,0.45), transparent 60%), radial-gradient(ellipse 50% 40% at 10% 90%, rgba(136,160,136,0.25), transparent 60%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-28 pb-32 md:pt-36 md:pb-44">
        <div className="grid md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-8 fade-up">
            <Eyebrow testId="hero-eyebrow">Healthcare Transformation · India</Eyebrow>
            <h1 className="font-serif mt-6 text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[var(--evara-text)]">
              We help healthcare leaders build <em className="text-[var(--evara-primary)]">measurably</em> better hospitals — patient by patient, process by process.
            </h1>
            <p className="mt-7 text-base md:text-lg text-[var(--evara-text-2)] max-w-2xl leading-relaxed">
              {EVARA.mission} EVARA partners with hospitals, IVF centres and healthcare organisations through the <span className="font-serif italic">Healthcare Excellence Transformation Suite</span> — a phased, evidence-led methodology.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/book" className="btn-primary" data-testid="hero-book-consultation-btn">
                Book a Consultation <ArrowRight size={16} />
              </Link>
              <Link to="/framework" className="btn-secondary" data-testid="hero-framework-btn">
                Explore the HETS Framework
              </Link>
            </div>
          </div>

          <div className="md:col-span-4 fade-up delay-2">
            <div className="card-evara p-6">
              <Eyebrow>The EVARA Promise</Eyebrow>
              <p className="mt-4 font-serif italic text-xl text-[var(--evara-text)] leading-snug">
                “We do not merely conduct training programs. We analyse, advise, build capabilities and transform.”
              </p>
              <div className="divider-rule my-5" />
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="eyebrow">Vision</div>
                  <p className="mt-1 text-[var(--evara-text-2)] leading-relaxed">{EVARA.vision}</p>
                </div>
                <div>
                  <div className="eyebrow">Approach</div>
                  <p className="mt-1 text-[var(--evara-text-2)] leading-relaxed">Analyse · Diagnose · Design · Implement · Train · Sustain</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function IndustriesRibbon() {
  return (
    <section
      className="bg-[var(--evara-bg-3)] py-10 border-y border-[var(--evara-border)]"
      data-testid="industries-ribbon"
    >
      <Marquee gradient={false} speed={32} pauseOnHover>
        {INDUSTRIES.concat(INDUSTRIES).map((ind, i) => (
          <span
            key={i}
            className="font-serif italic text-2xl md:text-3xl text-[var(--evara-text)] mx-12"
            data-testid={`industry-ribbon-${i}`}
          >
            {ind} <span className="text-[var(--evara-secondary)] mx-3">·</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}

function PromiseSection() {
  return (
    <section className="section-pad" data-testid="promise-section">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-5">
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="font-serif text-3xl md:text-5xl mt-5 leading-tight text-[var(--evara-text)]">
            A healthcare transformation studio, built by clinicians, analysts and operators.
          </h2>
          <p className="mt-6 text-[var(--evara-text-2)] leading-relaxed">
            EVARA is not a generic consulting firm. We are a small, senior team that pairs deep healthcare domain expertise with rigorous analytics. Every engagement is custom-built, measured against clear KPIs, and designed to leave behind capability — not just decks.
          </p>
          <Link to="/about" className="btn-secondary mt-7" data-testid="promise-about-btn">
            About the team <ArrowRight size={16} />
          </Link>
        </div>

        <div className="md:col-span-7 grid sm:grid-cols-2 gap-5">
          {VALUES.map((v, i) => (
            <div key={v.title} className="card-evara p-6" data-testid={`value-card-${i}`}>
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={14} className="text-[var(--evara-secondary)]" />
                <div className="eyebrow">Value · 0{i + 1}</div>
              </div>
              <div className="font-serif text-xl text-[var(--evara-primary)]">{v.title}</div>
              <p className="text-sm mt-2 text-[var(--evara-text-2)] leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HETSSection() {
  return (
    <section
      className="section-pad bg-[var(--evara-bg-3)]/60 grain-texture"
      data-testid="hets-section"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 items-end mb-14">
          <div className="md:col-span-7">
            <Eyebrow>The HETS Framework</Eyebrow>
            <h2 className="font-serif text-3xl md:text-5xl mt-5 leading-tight">
              Healthcare Excellence Transformation Suite — a four-phase methodology.
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-[var(--evara-text-2)] leading-relaxed">
              From baseline assessment to sustained culture change, HETS is the operating system we use to translate insight into outcomes. Each phase produces decision-grade artefacts that compound over time.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {HETS_PHASES.map((p, i) => (
            <div
              key={p.num}
              className="card-evara p-7 flex flex-col"
              data-testid={`hets-phase-${i}`}
            >
              <div
                className="font-serif text-5xl text-[var(--evara-secondary)] mb-4"
                aria-hidden
              >
                {p.num}
              </div>
              <div className="font-serif text-xl text-[var(--evara-primary)]">{p.title}</div>
              <p className="text-sm mt-2 text-[var(--evara-text-2)] leading-relaxed">{p.summary}</p>
              <div className="divider-rule my-5" />
              <ul className="space-y-2 text-sm">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-[var(--evara-text)]">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--evara-secondary)] shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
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

function ServicesSection() {
  return (
    <section className="section-pad" data-testid="services-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 mb-12 items-end">
          <div className="md:col-span-6">
            <Eyebrow>What we do</Eyebrow>
            <h2 className="font-serif text-3xl md:text-5xl mt-5 leading-tight">
              Four practice areas, one outcome — healthcare that performs.
            </h2>
          </div>
          <div className="md:col-span-6">
            <p className="text-[var(--evara-text-2)] leading-relaxed">
              Our practices are designed to be modular. Engage one to fix a specific gap, or combine them for an end-to-end transformation.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-5">
          {SERVICES.map((s, i) => (
            <div
              key={s.key}
              className={
                "card-evara p-7 flex flex-col " +
                (i === 0 ? "md:col-span-7" : i === 1 ? "md:col-span-5" : i === 2 ? "md:col-span-5" : "md:col-span-7")
              }
              data-testid={`service-card-${s.key}`}
            >
              <div className="flex items-baseline justify-between">
                <div className="eyebrow">0{i + 1}</div>
                <div className="text-xs text-[var(--evara-muted)]">{s.items.length} capabilities</div>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl mt-3 text-[var(--evara-primary)]">{s.title}</h3>
              <p className="mt-3 text-[var(--evara-text-2)] leading-relaxed">{s.blurb}</p>
              <div className="divider-rule my-5" />
              <ul className="grid grid-cols-2 gap-y-2 text-sm">
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[var(--evara-secondary)]" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OutcomesSection() {
  return (
    <section className="section-pad bg-[var(--evara-primary)] text-white" data-testid="outcomes-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 items-end mb-14">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3">
              <span className="dot" style={{ background: "#C2CCC2" }} />
              <span className="eyebrow" style={{ color: "#C2CCC2" }}>
                Expected outcomes
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl mt-5 leading-tight text-white">
              We agree the metrics before we agree the scope.
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-white/70 leading-relaxed">
              Every engagement begins with clear, measurable targets. Here is the kind of impact our methodology consistently produces.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {OUTCOMES.map((o, i) => (
            <div
              key={o.label}
              className="rounded-2xl border border-white/15 p-6 hover:border-white/40 transition-colors"
              data-testid={`outcome-card-${i}`}
            >
              <div className="font-serif text-4xl md:text-5xl text-[#EAECE8]">{o.stat}</div>
              <div className="mt-3 text-sm text-white/75">{o.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EngagementSection() {
  return (
    <section className="section-pad" data-testid="engagement-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-6">
            <Eyebrow>How we engage</Eyebrow>
            <h2 className="font-serif text-3xl md:text-5xl mt-5 leading-tight">Six ways to work with EVARA.</h2>
          </div>
          <div className="md:col-span-6">
            <p className="text-[var(--evara-text-2)] leading-relaxed">
              From a focused 4-week diagnostic to a multi-year transformation partnership, our engagement models are designed to meet you where you are.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ENGAGEMENT_MODELS.map((e, i) => (
            <div key={e.title} className="card-evara p-6" data-testid={`engagement-${i}`}>
              <div className="eyebrow">Model · 0{i + 1}</div>
              <div className="font-serif text-xl mt-3 text-[var(--evara-primary)]">{e.title}</div>
              <p className="mt-2 text-sm text-[var(--evara-text-2)] leading-relaxed">{e.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamPreview() {
  return (
    <section className="section-pad bg-[var(--evara-bg-3)]/60" data-testid="team-preview">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-6">
            <Eyebrow>The people</Eyebrow>
            <h2 className="font-serif text-3xl md:text-5xl mt-5 leading-tight">
              A senior team — never juniors on the front line.
            </h2>
          </div>
          <div className="md:col-span-6">
            <p className="text-[var(--evara-text-2)] leading-relaxed">
              EVARA engagements are led by the people whose names you see below. We believe consulting works best when accountability is personal.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {TEAM.map((t, i) => (
            <div key={t.name} className="card-evara overflow-hidden" data-testid={`team-card-${i}`}>
              <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--evara-bg-3)]">
                <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <div className="font-serif text-xl text-[var(--evara-primary)]">{t.name}</div>
                <div className="text-xs uppercase tracking-[0.14em] text-[var(--evara-text-2)] mt-1">
                  {t.role}
                </div>
                <p className="mt-3 text-sm text-[var(--evara-text-2)] leading-relaxed">{t.bio}</p>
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
      <div className="max-w-6xl mx-auto card-evara p-10 md:p-16 grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-8">
          <Eyebrow>Let’s talk</Eyebrow>
          <h3 className="font-serif text-3xl md:text-5xl mt-4 leading-tight">
            Tell us about your hospital. We’ll bring the framework.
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
      <IndustriesRibbon />
      <PromiseSection />
      <HETSSection />
      <ServicesSection />
      <OutcomesSection />
      <EngagementSection />
      <TeamPreview />
      <FinalCTA />
    </SiteLayout>
  );
}
