import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import Icon from "@/components/Icon";
import { useReveal } from "@/hooks/useReveal";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "@/data/evara";

export default function Industries() {
  useReveal();
  const [params] = useSearchParams();
  const paramIdx = parseInt(params.get("sector"), 10);
  const validIdx = Number.isInteger(paramIdx) && paramIdx >= 0 && paramIdx < INDUSTRIES.length;
  const [idx, setIdx] = React.useState(validIdx ? paramIdx : 0);
  React.useEffect(() => {
    if (validIdx) setIdx(paramIdx);
  }, [paramIdx, validIdx]);
  const current = INDUSTRIES[idx];

  return (
    <SiteLayout>
      <section className="section-pad bg-sage-gradient" data-testid="industries-hero">
        <div className="max-w-6xl mx-auto">
          <div className="eyebrow">Who we serve</div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-5 leading-[1.05]">
            Built for healthcare, <em className="not-italic text-[var(--evara-primary)] font-medium">across the spectrum.</em>
          </h1>
          <p className="mt-8 text-lg text-[var(--evara-text-2)] max-w-3xl leading-relaxed">
            Pick a sector to see how EVARA adapts to your clinical, cultural and commercial reality.
          </p>
        </div>
      </section>

      <section className="section-pad pt-16" data-testid="industries-picker">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-8 items-start">
          {/* Left: sector list */}
          <nav className="md:col-span-5 md:sticky md:top-28 self-start" aria-label="Sectors">
            <div className="eyebrow mb-4">Explore a sector</div>
            <ul className="space-y-2" role="tablist">
              {INDUSTRIES.map((ind, i) => {
                const selected = i === idx;
                return (
                  <li key={ind.name}>
                    <button
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setIdx(i)}
                      className={
                        "w-full text-left rounded-2xl border transition-all duration-300 p-4 md:p-5 flex items-center gap-4 " +
                        (selected
                          ? "bg-[var(--evara-bg-mint)] border-[rgba(23,105,74,0.45)] shadow-[0_18px_40px_-24px_rgba(23,105,74,0.25)]"
                          : "bg-white/70 border-[var(--evara-border)] hover:border-[var(--evara-sage)]")
                      }
                      data-testid={`industry-tab-${i}`}
                    >
                      <div
                        className={
                          "shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-colors " +
                          (selected
                            ? "bg-[var(--evara-primary)] text-white"
                            : "bg-[var(--evara-bg-mint)] text-[var(--evara-primary)]")
                        }
                      >
                        <Icon name={ind.icon} size={18} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-3">
                          <div className="eyebrow" style={{ color: selected ? "var(--evara-primary)" : "var(--evara-muted)" }}>
                            Sector · 0{i + 1}
                          </div>
                          <ArrowRight size={14} className={selected ? "text-[var(--evara-primary)]" : "text-[var(--evara-muted)]"} />
                        </div>
                        <div className="font-serif text-base md:text-lg mt-1 text-[var(--evara-primary)] leading-snug">
                          {ind.name}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right: detail panel */}
          <div className="md:col-span-7">
            <div key={current.name} className="card-evara p-8 md:p-10 fade-up" data-testid={`industry-panel-${idx}`}>
              <div className="flex items-center gap-4">
                <div className="icon-chip">
                  <Icon name={current.icon} size={22} />
                </div>
                <div>
                  <div className="eyebrow">Sector · 0{idx + 1}</div>
                  <h2 className="font-serif text-2xl md:text-4xl mt-1 text-[var(--evara-primary)] leading-tight">
                    {current.name}
                  </h2>
                </div>
              </div>

              <p className="mt-6 text-[var(--evara-text-2)] leading-relaxed text-base md:text-lg">
                {current.blurb}
              </p>

              <div className="divider-rule my-7" />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[var(--evara-muted)]">
                  Working in <span className="font-serif italic text-[var(--evara-primary)]">{current.name}</span>?
                </p>
                <Link to="/book" className="btn-primary" data-testid={`industry-panel-cta-${idx}`}>
                  Schedule a Consultation <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
