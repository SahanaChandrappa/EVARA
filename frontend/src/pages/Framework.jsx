import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import Icon from "@/components/Icon";
import { useReveal } from "@/hooks/useReveal";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { HETS_PHASES, IMPACT } from "@/data/evara";

export default function Framework() {
  useReveal();
  const [params] = useSearchParams();
  const phaseParam = parseInt(params.get("phase"), 10);
  const focused = Number.isInteger(phaseParam) && phaseParam >= 1 && phaseParam <= HETS_PHASES.length;
  const [idx, setIdx] = React.useState(focused ? phaseParam - 1 : 0);
  React.useEffect(() => {
    if (focused) setIdx(phaseParam - 1);
  }, [focused, phaseParam]);
  const current = HETS_PHASES[idx];

  const go = (dir) => {
    const next = (idx + dir + HETS_PHASES.length) % HETS_PHASES.length;
    setIdx(next);
  };

  return (
    <SiteLayout>
      <section className="section-pad bg-sage-gradient bg-hero-watermark" data-testid="framework-hero">
        <div className="max-w-6xl mx-auto">
          {focused ? (
            <>
              <div className="eyebrow">Framework · Step {current.num} of {HETS_PHASES.length}</div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-5 leading-[1.05]">
                <em className="not-italic text-[var(--evara-primary)] font-medium">{current.title}</em>
              </h1>
              <p className="mt-8 text-lg text-[var(--evara-text-2)] leading-relaxed max-w-3xl">
                {current.summary}
              </p>
            </>
          ) : (
            <>
              <div className="eyebrow">Transformation Framework</div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-5 leading-[1.05]">
                Analyze · Diagnose · Design ·<br />
                <em className="not-italic text-[var(--evara-primary)] font-medium">Implement · Train · Sustain.</em>
              </h1>
              <p className="mt-8 text-lg text-[var(--evara-text-2)] leading-relaxed max-w-3xl">
                Click any phase below to see what it delivers. EVARA’s six-phase framework converts assessment data into measurable, sustained change across people, process and patient experience.
              </p>
            </>
          )}
        </div>
      </section>

      <section className="section-pad pt-16" data-testid="framework-picker">
        <div className="max-w-6xl mx-auto">
          {focused ? (
            <Link
              to="/framework"
              className="inline-flex items-center gap-2 text-sm font-bold text-[var(--evara-primary)] hover:underline mb-2"
              data-testid="framework-view-all-link"
            >
              ← View all phases
            </Link>
          ) : (
          <>
          {/* Clickable 6-node timeline */}
          <div className="eyebrow mb-6">Explore a phase</div>
          <div className="glass-card p-6 md:p-8 timeline-rail grid grid-cols-3 md:grid-cols-6 gap-4 md:gap-6">
            {HETS_PHASES.map((p, i) => {
              const selected = i === idx;
              return (
                <button
                  key={p.num}
                  onClick={() => setIdx(i)}
                  className="timeline-step text-center group focus:outline-none"
                  aria-selected={selected}
                  data-testid={`framework-tab-${i}`}
                >
                  <div className="flex flex-col items-center">
                    <span
                      className="timeline-node transition-all"
                      style={
                        selected
                          ? { background: "var(--evara-primary)", borderColor: "var(--evara-primary)", color: "#fff", transform: "scale(1.1)" }
                          : undefined
                      }
                    >
                      <Icon name={p.icon} size={16} />
                    </span>
                  </div>
                  <div className="eyebrow mt-3" style={{ color: selected ? "var(--evara-primary)" : "var(--evara-sage)" }}>
                    Step {p.num}
                  </div>
                  <div
                    className="font-serif text-base md:text-lg mt-1 leading-tight"
                    style={{ color: selected ? "var(--evara-primary)" : "var(--evara-text)" }}
                  >
                    {p.title}
                  </div>
                </button>
              );
            })}
          </div>
          </>
          )}

          {/* Detail panel */}
          <div key={current.num} className="card-evara p-8 md:p-10 mt-8 fade-up" data-testid={`framework-panel-${idx}`}>
            <div className="grid md:grid-cols-12 gap-8">
              <div className="md:col-span-4">
                <div className="icon-chip">
                  <Icon name={current.icon} size={22} />
                </div>
                <div className="eyebrow mt-5">Phase {current.num}</div>
                <h3 className="font-serif text-2xl md:text-3xl mt-2 text-[var(--evara-primary)] leading-tight">
                  {current.title}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-[var(--evara-text-2)] leading-relaxed">{current.summary}</p>
                <div className="divider-rule my-6" />
                <div className="eyebrow mb-3">What we deliver</div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {current.bullets.map((b) => (
                    <div key={b} className="flex items-start gap-2.5 text-sm">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--evara-sage)] shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="divider-rule my-7" />

            <div className="flex flex-wrap items-center justify-between gap-3">
              {!focused ? (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => go(-1)}
                  className="btn-ghost !py-2 !px-4"
                  data-testid="framework-prev-btn"
                  aria-label="Previous phase"
                >
                  <ChevronLeft size={16} /> Previous
                </button>
                <button
                  onClick={() => go(1)}
                  className="btn-ghost !py-2 !px-4"
                  data-testid="framework-next-btn"
                  aria-label="Next phase"
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
              ) : (
                <p className="text-xs text-[var(--evara-muted)]">
                  Step {current.num} of {HETS_PHASES.length} · EVARA Transformation Framework
                </p>
              )}
              <Link to="/book" className="btn-primary" data-testid={`framework-panel-cta-${idx}`}>
                Schedule a Consultation <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {!focused && (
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
      )}
    </SiteLayout>
  );
}
