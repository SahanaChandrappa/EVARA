import React from "react";
import { Link } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import Icon from "@/components/Icon";
import { useReveal } from "@/hooks/useReveal";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "@/data/evara";

export default function Industries() {
  useReveal();
  return (
    <SiteLayout>
      <section className="section-pad bg-sage-gradient" data-testid="industries-hero">
        <div className="max-w-6xl mx-auto">
          <div className="eyebrow">Who we serve</div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-5 leading-[1.05]">
            Built for healthcare — <em className="not-italic text-[var(--evara-primary)] font-medium">across the spectrum.</em>
          </h1>
          <p className="mt-8 text-lg text-[var(--evara-text-2)] max-w-3xl leading-relaxed">
            From single-specialty IVF centres to multi-location hospital networks, diagnostic chains and high-growth healthcare startups — EVARA’s methodology adapts to your clinical, cultural and commercial reality.
          </p>
        </div>
      </section>

      <section className="section-pad pt-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-5">
          {INDUSTRIES.map((ind, i) => (
            <div key={ind.name} className="card-evara p-7 flex gap-5 items-start reveal" data-testid={`industry-card-${i}`}>
              <div className="icon-chip shrink-0">
                <Icon name={ind.icon} size={22} />
              </div>
              <div>
                <div className="flex items-baseline justify-between">
                  <div className="eyebrow">0{i + 1}</div>
                  <span className="text-xs text-[var(--evara-muted)] ml-3">Sector</span>
                </div>
                <h3 className="font-serif text-2xl mt-2 text-[var(--evara-primary)]">{ind.name}</h3>
                <p className="mt-3 text-sm text-[var(--evara-text-2)] leading-relaxed">{ind.blurb}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad pt-16">
        <div className="max-w-6xl mx-auto glass-card p-10 md:p-14 flex flex-col md:flex-row gap-8 items-center justify-between reveal">
          <div>
            <div className="eyebrow">Not sure where you fit?</div>
            <h3 className="font-serif text-2xl md:text-4xl mt-3 leading-tight">
              Let’s map the right approach <em className="not-italic text-[var(--evara-primary)] font-medium">for your organisation.</em>
            </h3>
          </div>
          <Link to="/book" className="btn-primary" data-testid="industries-book-btn">
            Schedule a Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
