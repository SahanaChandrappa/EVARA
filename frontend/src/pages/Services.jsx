import React from "react";
import { Link } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import Icon from "@/components/Icon";
import { useReveal } from "@/hooks/useReveal";
import { ArrowRight } from "lucide-react";
import { SERVICES, ENGAGEMENT_MODELS } from "@/data/evara";

export default function Services() {
  useReveal();
  return (
    <SiteLayout>
      <section className="section-pad bg-sage-gradient" data-testid="services-hero">
        <div className="max-w-6xl mx-auto">
          <div className="eyebrow">Services</div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-5 leading-[1.05]">
            Six practices. Modular by design.<br />
            <em className="not-italic text-[var(--evara-primary)] font-medium">Outcomes by default.</em>
          </h1>
          <p className="mt-8 text-lg text-[var(--evara-text-2)] max-w-3xl leading-relaxed">
            Engage one practice for a focused problem, or combine all six for an end-to-end transformation under EVARA’s six-step framework.
          </p>
        </div>
      </section>

      <section className="section-pad pt-16">
        <div className="max-w-6xl mx-auto space-y-6">
          {SERVICES.map((s, i) => (
            <div key={s.key} className="card-evara p-8 md:p-10 grid md:grid-cols-12 gap-8 reveal" data-testid={`services-block-${s.key}`}>
              <div className="md:col-span-5">
                <div className="icon-chip">
                  <Icon name={s.icon} size={20} />
                </div>
                <div className="eyebrow mt-5">Practice · 0{i + 1}</div>
                <h2 className="font-serif text-2xl md:text-4xl mt-3 text-[var(--evara-primary)] leading-tight">
                  {s.title}
                </h2>
                <p className="mt-4 text-[var(--evara-text-2)] leading-relaxed">{s.blurb}</p>
              </div>
              <div className="md:col-span-7">
                <div className="eyebrow mb-3">Capabilities</div>
                <ul className="grid sm:grid-cols-2 gap-y-3 text-sm">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--evara-sage)] shrink-0" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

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
    </SiteLayout>
  );
}
