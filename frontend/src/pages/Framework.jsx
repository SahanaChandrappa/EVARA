import React from "react";
import { Link } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import Icon from "@/components/Icon";
import { useReveal } from "@/hooks/useReveal";
import { ArrowRight } from "lucide-react";
import { HETS_PHASES, IMPACT } from "@/data/evara";

export default function Framework() {
  useReveal();
  return (
    <SiteLayout>
      <section className="section-pad bg-sage-gradient bg-hero-watermark" data-testid="framework-hero">
        <div className="max-w-6xl mx-auto">
          <div className="eyebrow">Transformation Framework</div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-5 leading-[1.05]">
            Analyze · Diagnose · Design ·<br />
            <em className="not-italic text-[var(--evara-primary)] font-medium">Implement · Train · Sustain.</em>
          </h1>
          <p className="mt-8 text-lg text-[var(--evara-text-2)] leading-relaxed max-w-3xl">
            EVARA’s six-phase framework is our operating system for healthcare transformation — converting assessment data into measurable, sustained change across people, process and patient experience.
          </p>
        </div>
      </section>

      <section className="section-pad pt-16" data-testid="framework-timeline">
        <div className="max-w-7xl mx-auto reveal">
          <div className="eyebrow mb-4">End-to-end transformation journey</div>
          <div className="glass-card p-7 md:p-9 timeline-rail grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {HETS_PHASES.map((p, i) => (
              <div key={p.num} className="timeline-step text-center" data-testid={`framework-timeline-step-${i}`}>
                <div className="flex flex-col items-center">
                  <span className="timeline-node">
                    <Icon name={p.icon} size={16} />
                  </span>
                </div>
                <div className="eyebrow mt-4" style={{ color: "var(--evara-sage)" }}>Step {p.num}</div>
                <div className="font-serif text-xl text-[var(--evara-primary)] mt-1">{p.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="max-w-6xl mx-auto space-y-6">
          {HETS_PHASES.map((p, i) => (
            <div key={p.num} className="card-evara p-8 md:p-10 grid md:grid-cols-12 gap-8 reveal" data-testid={`framework-phase-${i}`}>
              <div className="md:col-span-4">
                <div className="icon-chip">
                  <Icon name={p.icon} size={20} />
                </div>
                <div className="eyebrow mt-5">Phase {p.num}</div>
                <h3 className="font-serif text-2xl md:text-3xl mt-2 text-[var(--evara-primary)] leading-tight">
                  {p.title}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-[var(--evara-text-2)] leading-relaxed">{p.summary}</p>
                <div className="divider-rule my-6" />
                <div className="grid sm:grid-cols-2 gap-4">
                  {p.bullets.map((b) => (
                    <div key={b} className="flex items-start gap-2.5 text-sm">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--evara-sage)] shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-soft-sage" data-testid="framework-outcomes">
        <div className="max-w-6xl mx-auto reveal">
          <div className="eyebrow">Expected outcomes</div>
          <h2 className="font-serif text-3xl md:text-5xl mt-4 leading-tight">
            What the framework <em className="not-italic text-[var(--evara-primary)] font-medium">measurably produces.</em>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-12">
            {IMPACT.map((o) => (
              <div key={o.label} className="glass-card p-6">
                <div className="font-serif text-4xl md:text-5xl text-[var(--evara-primary)] leading-none">{o.stat}</div>
                <div className="mt-4 h-[1px] w-10 bg-[var(--evara-mint)]" />
                <div className="mt-3 text-sm text-[var(--evara-text-2)]">{o.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link to="/book" className="btn-primary" data-testid="framework-book-btn">
              Schedule a Consultation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
