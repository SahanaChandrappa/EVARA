import React from "react";
import { Link } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import { ArrowRight } from "lucide-react";
import { HETS_PHASES, OUTCOMES, IMAGES } from "@/data/evara";

const JOURNEY = ["Analyze", "Diagnose", "Design", "Implement", "Train", "Sustain"];

export default function Framework() {
  return (
    <SiteLayout>
      <section className="section-pad" data-testid="framework-hero">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-7">
            <div className="eyebrow">The HETS Framework</div>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl mt-5 leading-[1.05]">
              Healthcare Excellence <span className="text-[var(--evara-primary)]">Transformation Suite.</span>
            </h1>
            <p className="mt-7 text-lg text-[var(--evara-text-2)] leading-relaxed max-w-2xl">
              HETS is our operating system for healthcare transformation — a four-phase methodology that converts assessment data into measurable, sustained change.
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[var(--evara-border)]">
              <img src={IMAGES.framework} alt="HETS framework" className="w-full h-72 object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="max-w-6xl mx-auto">
          <div className="eyebrow mb-4">End-to-end transformation journey</div>
          <div className="card-evara p-6 md:p-8 flex flex-wrap items-center gap-3 md:gap-5 bg-pista-soft" data-testid="journey-flow">
            {JOURNEY.map((j, i) => (
              <React.Fragment key={j}>
                <div className="flex items-center gap-2">
                  <span className="font-serif text-xs text-[var(--evara-pista-deep)]">0{i + 1}</span>
                  <span className="font-serif text-lg md:text-2xl text-[var(--evara-primary)]">{j}</span>
                </div>
                {i < JOURNEY.length - 1 && (
                  <span className="text-[var(--evara-pista-deep)]">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="max-w-6xl mx-auto space-y-6">
          {HETS_PHASES.map((p, i) => (
            <div key={p.num} className="card-evara p-8 md:p-10 grid md:grid-cols-12 gap-8" data-testid={`framework-phase-${i}`}>
              <div className="md:col-span-4">
                <div className="font-serif text-6xl md:text-7xl text-[var(--evara-pista-deep)]">{p.num}</div>
                <h3 className="font-serif text-2xl md:text-3xl mt-4 text-[var(--evara-primary)] leading-tight">
                  {p.title}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-[var(--evara-text-2)] leading-relaxed">{p.summary}</p>
                <div className="divider-rule my-6" />
                <div className="grid sm:grid-cols-2 gap-4">
                  {p.bullets.map((b) => (
                    <div key={b} className="flex items-start gap-2.5 text-sm">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--evara-secondary)] shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-[var(--evara-primary)] text-white" data-testid="framework-outcomes">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <span className="dot" style={{ background: "#C2CCC2" }} />
            <span className="eyebrow" style={{ color: "#C2CCC2" }}>Outcomes</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl mt-4 leading-tight text-white">
            What HETS produces, measurably.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-12">
            {OUTCOMES.map((o, i) => (
              <div key={o.label} className="rounded-2xl border border-white/15 p-6">
                <div className="font-serif text-4xl md:text-5xl text-[#EAECE8]">{o.stat}</div>
                <div className="mt-3 text-sm text-white/75">{o.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link to="/book" className="btn-secondary" data-testid="framework-book-btn" style={{ borderColor: "#EAECE8", color: "#EAECE8" }}>
              Book a Consultation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
