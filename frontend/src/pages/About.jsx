import React from "react";
import { Link } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import { ArrowRight } from "lucide-react";
import { EVARA, TEAM, VALUES, IMAGES } from "@/data/evara";

export default function About() {
  return (
    <SiteLayout>
      <section className="section-pad" data-testid="about-hero">
        <div className="max-w-6xl mx-auto">
          <div className="eyebrow">About EVARA</div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl mt-5 leading-[1.05]">
            Healthcare runs on people, process and evidence.<br />
            <span className="text-[var(--evara-primary)]">We work on all three.</span>
          </h1>
          <p className="mt-7 text-lg text-[var(--evara-text-2)] max-w-3xl leading-relaxed">
            EVARA is a healthcare transformation studio based in India. We help hospitals, IVF centres and healthcare organisations build measurable, lasting excellence — in patient experience, clinical operations, quality systems and leadership.
          </p>
        </div>
      </section>

      <section className="section-pad pt-0" data-testid="about-mission">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10">
          <div className="md:col-span-6 card-evara p-8">
            <div className="eyebrow">Mission</div>
            <p className="font-serif text-2xl md:text-3xl mt-4 leading-snug text-[var(--evara-text)]">
              {EVARA.mission}
            </p>
          </div>
          <div className="md:col-span-6 card-evara p-8">
            <div className="eyebrow">Vision</div>
            <p className="font-serif text-2xl md:text-3xl mt-4 leading-snug text-[var(--evara-text)]">
              {EVARA.vision}
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-pista-soft" data-testid="about-values">
        <div className="max-w-6xl mx-auto">
          <div className="eyebrow">Our values</div>
          <h2 className="font-serif text-3xl md:text-5xl mt-4 leading-tight">
            Six principles that guide every engagement.
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {VALUES.map((v, i) => (
              <div key={v.title} className="card-evara p-6">
                <div className="eyebrow">0{i + 1}</div>
                <div className="font-serif text-xl mt-3 text-[var(--evara-primary)]">{v.title}</div>
                <p className="mt-2 text-sm text-[var(--evara-text-2)] leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad" data-testid="about-team">
        <div className="max-w-6xl mx-auto">
          <div className="eyebrow">Leadership</div>
          <h2 className="font-serif text-3xl md:text-5xl mt-4 leading-tight">Meet the team.</h2>
          <div className="grid md:grid-cols-3 gap-5 mt-12">
            {TEAM.map((t, i) => (
              <div key={t.name} className="card-evara overflow-hidden" data-testid={`about-team-card-${i}`}>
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

      <section className="section-pad pt-0" data-testid="about-cta">
        <div className="max-w-6xl mx-auto card-evara p-10 md:p-14 flex flex-col md:flex-row gap-8 items-center justify-between">
          <div>
            <div className="eyebrow">Let’s build something measurable</div>
            <h3 className="font-serif text-2xl md:text-4xl mt-3 leading-tight">
              30-minute discovery. Zero obligation.
            </h3>
          </div>
          <Link to="/book" className="btn-primary" data-testid="about-book-btn">
            Book a Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
