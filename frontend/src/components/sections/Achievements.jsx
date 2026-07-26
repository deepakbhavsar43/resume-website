import SectionHeader from "@/components/sections/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { ACHIEVEMENTS, TESTIMONIALS } from "@/data/content";
import { Quote } from "lucide-react";

export default function Achievements() {
  return (
    <section id="achievements" data-testid="achievements-section" className="py-28 md:py-40 bg-surface">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <SectionHeader number="06" kicker="Achievements & Certifications" title="Recognition & proof of work." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Achievements list */}
          <div className="lg:col-span-6 divide-y divide-ink/10 border-y border-ink/10">
            {ACHIEVEMENTS.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.06}>
                <div className="flex items-start justify-between gap-4 py-6" data-testid={`achievement-${i}`}>
                  <div>
                    <h3 className="font-display font-bold text-xl text-ink">{a.title}</h3>
                    <p className="text-ink-secondary mt-1">{a.desc}</p>
                  </div>
                  <span className="font-mono-label text-xs text-ink-tertiary whitespace-nowrap pt-1">{a.year}</span>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Featured testimonial */}
          <div className="lg:col-span-6">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={i} delay={0.1}>
                <figure className="bg-ink text-bone rounded-2xl p-8 md:p-12 h-full flex flex-col" data-testid={`testimonial-${i}`}>
                  <Quote size={40} className="text-cobalt mb-6" />
                  <blockquote className="font-display font-medium text-xl md:text-2xl tracking-tight leading-snug flex-1">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-8 pt-6 border-t border-bone/15">
                    <p className="font-mono-label text-sm text-bone">{t.author}</p>
                    <p className="font-mono-label text-xs text-bone/60">{t.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
