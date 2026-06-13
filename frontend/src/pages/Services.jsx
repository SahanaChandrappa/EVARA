import React from "react";
import { Link } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import { ArrowRight } from "lucide-react";
import { SERVICES, ENGAGEMENT_MODELS } from "@/data/evara";

export default function Services() {
  return (
    <SiteLayout>
      <section className="section-pad" data-testid="services-hero">
        <div className="max-w-6xl mx-auto">
          <div className="eyebrow">Services</div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl mt-5 leading-[1.05]">
            Four practices. Modular by design.<br />
            <span className="text-[var(--evara-primary)]">Outcomes by default.</span>
          </h1>
          <p className="mt-7 text-lg text-[var(--evara-text-2)] max-w-3xl leading-relaxed">
            Engage one service to solve a focused problem — or combine them for an end-to-end transformation under the HETS framework.
          </p>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="max-w-6xl mx-auto space-y-6">
          {SERVICES.map((s, i) => (
            <div key={s.key} className="card-evara p-8 md:p-10 grid md:grid-cols-12 gap-8" data-testid={`services-block-${s.key}`}>
              <div className="md:col-span-5">
                <div className="eyebrow">Practice · 0{i + 1}</div>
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
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--evara-secondary)] shrink-0" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-pista-soft" data-testid="services-engagement">
        <div className="max-w-6xl mx-auto">
          <div className="eyebrow">Engagement models</div>
          <h2 className="font-serif text-3xl md:text-5xl mt-4 leading-tight">Pick the depth that fits.</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {ENGAGEMENT_MODELS.map((e, i) => (
              <div key={e.title} className="card-evara p-6">
                <div className="eyebrow">Model · 0{i + 1}</div>
                <div className="font-serif text-xl mt-3 text-[var(--evara-primary)]">{e.title}</div>
                <p className="mt-2 text-sm text-[var(--evara-text-2)] leading-relaxed">{e.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link to="/book" className="btn-primary" data-testid="services-book-btn">
              Book a Consultation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
