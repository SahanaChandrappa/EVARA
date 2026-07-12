import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import Icon from "@/components/Icon";
import { useReveal } from "@/hooks/useReveal";
import { ArrowRight } from "lucide-react";
import { SERVICES, ENGAGEMENT_MODELS } from "@/data/evara";
import ServiceDashboard from "@/components/ServiceDashboard";

export default function Services() {
  useReveal();
  const [params] = useSearchParams();
  const paramKey = params.get("practice");
  const focused = Boolean(paramKey && SERVICES.some((s) => s.key === paramKey));
  const [active, setActive] = React.useState(
    SERVICES.some((s) => s.key === paramKey) ? paramKey : SERVICES[0].key
  );
  React.useEffect(() => {
    if (paramKey && SERVICES.some((s) => s.key === paramKey)) setActive(paramKey);
  }, [paramKey]);
  const current = SERVICES.find((s) => s.key === active) || SERVICES[0];
  const activeIndex = SERVICES.findIndex((s) => s.key === active);

  return (
    <SiteLayout>
      <section className="section-pad bg-sage-gradient" data-testid="services-hero">
        <div className="max-w-6xl mx-auto">
          {focused ? (
            <>
              <div className="eyebrow">Services · Practice 0{activeIndex + 1}</div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-5 leading-[1.05]">
                <em className="not-italic text-[var(--evara-primary)] font-medium">{current.title}</em>
              </h1>
              <p className="mt-8 text-lg text-[var(--evara-text-2)] max-w-3xl leading-relaxed">
                {current.blurb}
              </p>
            </>
          ) : (
            <>
              <div className="eyebrow">Services</div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-5 leading-[1.05]">
                Seven practices. Modular by design.<br />
                <em className="not-italic text-[var(--evara-primary)] font-medium">Outcomes by default.</em>
              </h1>
              <p className="mt-8 text-lg text-[var(--evara-text-2)] max-w-3xl leading-relaxed">
                Pick a practice to explore. Engage one for a focused problem, or combine all seven for an end-to-end transformation under EVARA’s six-step framework.
              </p>
            </>
          )}
        </div>
      </section>

      <section className="section-pad pt-16" data-testid="services-picker">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-8 items-start">
          {/* Left: clickable service list (hidden in focused mode) */}
          {!focused && (
          <nav className="md:col-span-5 md:sticky md:top-28 self-start" aria-label="Services list">
            <div className="eyebrow mb-4">Explore a practice</div>
            <ul className="space-y-2" role="tablist">
              {SERVICES.map((s, i) => {
                const selected = s.key === active;
                return (
                  <li key={s.key}>
                    <button
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActive(s.key)}
                      className={
                        "w-full text-left rounded-2xl border transition-all duration-300 p-4 md:p-5 flex items-start gap-4 " +
                        (selected
                          ? "bg-[var(--evara-bg-mint)] border-[rgba(23,105,74,0.45)] shadow-[0_18px_40px_-24px_rgba(23,105,74,0.25)]"
                          : "bg-white/70 border-[var(--evara-border)] hover:border-[var(--evara-sage)]")
                      }
                      data-testid={`service-tab-${s.key}`}
                    >
                      <div
                        className={
                          "shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-colors " +
                          (selected
                            ? "bg-[var(--evara-primary)] text-white"
                            : "bg-[var(--evara-bg-mint)] text-[var(--evara-primary)]")
                        }
                      >
                        <Icon name={s.icon} size={18} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-3">
                          <div className="eyebrow" style={{ color: selected ? "var(--evara-primary)" : "var(--evara-muted)" }}>
                            Practice · 0{i + 1}
                          </div>
                          <ArrowRight
                            size={14}
                            className={selected ? "text-[var(--evara-primary)]" : "text-[var(--evara-muted)]"}
                          />
                        </div>
                        <div className="font-serif text-base md:text-lg mt-1 text-[var(--evara-primary)] leading-snug">
                          {s.title}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
          )}

          {/* Right: detail panel */}
          <div className={focused ? "md:col-span-12" : "md:col-span-7"}>
            {focused && (
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-bold text-[var(--evara-primary)] hover:underline mb-5"
                data-testid="services-view-all-link"
              >
                ← View all practices
              </Link>
            )}
            <div
              key={current.key}
              className="card-evara p-8 md:p-10 fade-up"
              data-testid={`service-panel-${current.key}`}
            >
              <div className="flex items-start gap-4 flex-wrap">
                <div className="icon-chip">
                  <Icon name={current.icon} size={22} />
                </div>
                <div className="flex-1 min-w-[240px]">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="eyebrow">Practice · 0{activeIndex + 1}</div>
                    {current.flagship && (
                      <span className="inline-flex items-center rounded-full bg-[var(--evara-primary)] text-white px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] font-semibold">
                        Flagship diagnostic
                      </span>
                    )}
                  </div>
                  <h2 className="font-serif text-2xl md:text-4xl mt-1 text-[var(--evara-primary)] leading-tight">
                    {current.title}
                  </h2>
                  <p className="mt-3 text-sm md:text-base text-[var(--evara-text-2)] leading-relaxed italic">
                    {current.blurb}
                  </p>
                </div>
              </div>

              <div className="divider-rule my-7" />

              {/* Overview */}
              <div className="eyebrow mb-3">Overview</div>
              <p className="text-[var(--evara-text-2)] leading-relaxed">{current.overview}</p>

              {/* Who It's For */}
              <div className="mt-7 rounded-2xl border border-[var(--evara-border)] bg-[var(--evara-bg-mint)]/60 p-5 md:p-6">
                <div className="eyebrow mb-2">Who it&apos;s for</div>
                <p className="text-sm text-[var(--evara-text-2)] leading-relaxed">
                  {current.whoItsFor}
                </p>
              </div>

              <div className="divider-rule my-7" />

              {/* Deliverables */}
              <div className="eyebrow mb-4">What you get — deliverables</div>
              <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-6 text-sm">
                {current.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5" data-testid={`service-deliverable-${current.key}`}>
                    <span className="mt-1.5 shrink-0 text-[var(--evara-primary)]">
                      <Icon name="Check" size={14} />
                    </span>
                    <span className="leading-relaxed">{d}</span>
                  </li>
                ))}
              </ul>

              <div className="divider-rule my-7" />

              {/* Process — 6 step timeline */}
              <div className="eyebrow mb-5">Our process — six steps</div>
              <ol className="grid md:grid-cols-2 gap-4">
                {current.process.map((p, idx) => (
                  <li
                    key={p.phase}
                    className="relative rounded-2xl border border-[var(--evara-border)] bg-white p-4 md:p-5 flex items-start gap-4"
                    data-testid={`service-process-step-${current.key}-${idx}`}
                  >
                    <div className="shrink-0 w-9 h-9 rounded-lg bg-[var(--evara-bg-mint)] text-[var(--evara-primary)] font-serif text-base flex items-center justify-center">
                      0{idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-serif text-lg text-[var(--evara-primary)] leading-tight">
                        {p.phase}
                      </div>
                      <p className="mt-1.5 text-sm text-[var(--evara-text-2)] leading-relaxed">
                        {p.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="divider-rule my-7" />

              {/* Outcomes */}
              <div className="eyebrow mb-4">Outcomes you can expect</div>
              <ul className="space-y-2.5">
                {current.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-3 text-sm" data-testid={`service-outcome-${current.key}`}>
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-[var(--evara-primary)] shrink-0" />
                    <span className="leading-relaxed">{o}</span>
                  </li>
                ))}
              </ul>

              <div className="divider-rule my-7" />

              <ServiceDashboard serviceKey={current.key} serviceTitle={current.title} />

              <div className="divider-rule my-7" />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[var(--evara-muted)]">
                  Interested in <span className="font-serif italic text-[var(--evara-primary)]">{current.title}</span>?
                </p>
                <div className="flex flex-wrap gap-3">
                  {current.key === "assessment" && (
                    <Link to="/operational-assessment" className="btn-secondary" data-testid="service-panel-oa-link">
                      Explore the full assessment <ArrowRight size={16} />
                    </Link>
                  )}
                  <Link to="/book" className="btn-primary" data-testid={`service-panel-cta-${current.key}`}>
                    Schedule a Consultation <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!focused && (
      <section className="section-pad pt-4" data-testid="services-oa-teaser">
        <div className="max-w-6xl mx-auto">
          <div className="card-evara p-8 md:p-10 flex flex-wrap md:flex-nowrap items-center gap-8 border-[var(--evara-primary)]/30">
            <div className="shrink-0 w-14 h-14 rounded-2xl bg-[var(--evara-primary)] text-white flex items-center justify-center">
              <Icon name="ClipboardCheck" size={24} />
            </div>
            <div className="flex-1 min-w-[240px]">
              <div className="eyebrow">Flagship Diagnostic</div>
              <h2 className="font-serif text-2xl md:text-3xl mt-1 text-[var(--evara-primary)] leading-tight">
                Operational Assessment
              </h2>
              <p className="mt-3 text-sm text-[var(--evara-text-2)] leading-relaxed max-w-2xl">
                Not sure where to start? Our six-step Operational Assessment evaluates your people, processes, technology, quality and governance, then hands you a prioritized transformation roadmap.
              </p>
            </div>
            <Link to="/operational-assessment" className="btn-primary shrink-0" data-testid="services-oa-link">
              Explore the Assessment <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      )}

      {!focused && (
      <section className="section-pad bg-soft-sage" data-testid="services-engagement">
        <div className="max-w-6xl mx-auto reveal">
          <div className="eyebrow">Engagement models</div>
          <h2 className="font-serif text-3xl md:text-5xl mt-4 leading-tight">
            Pick the depth <em className="not-italic text-[var(--evara-primary)] font-medium">that fits.</em>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {ENGAGEMENT_MODELS.map((e, i) => (
              <div key={e.title} className="glass-card p-6">
                <div className="eyebrow">Model · 0{i + 1}</div>
                <div className="font-serif text-xl mt-3 text-[var(--evara-primary)]">{e.title}</div>
                <p className="mt-2 text-sm text-[var(--evara-text-2)] leading-relaxed">{e.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link to="/book" className="btn-primary" data-testid="services-book-btn">
              Schedule a Consultation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      )}
    </SiteLayout>
  );
}
