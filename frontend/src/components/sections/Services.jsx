import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/sections/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { SERVICES } from "@/data/content";

export default function Services({ onDiscuss }) {
  return (
    <section id="services" data-testid="services-section" className="py-28 md:py-40 bg-bone">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <SectionHeader number="03" kicker="Freelance Services" title="Ways I can plug into your team." />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ink/10 border border-ink/10">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={(i % 2) * 0.08} className="bg-bone">
              <div className="group p-8 md:p-12 h-full flex flex-col" data-testid={`service-${s.id}`}>
                <div className="flex items-start justify-between mb-6">
                  <span className="font-mono-label text-cobalt text-sm">0{i + 1}</span>
                </div>
                <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight leading-tight text-ink mb-4">
                  {s.title}
                </h3>
                <p className="text-ink-secondary leading-relaxed mb-6 flex-1">{s.desc}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {s.tags.map((t) => (
                    <span key={t} className="font-mono-label text-xs border border-ink/15 px-3 py-1 rounded-full text-ink-secondary">
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  onClick={onDiscuss}
                  data-testid={`service-cta-${s.id}`}
                  className="group/btn inline-flex items-center gap-2 text-ink font-medium self-start link-sweep"
                >
                  Discuss project
                  <ArrowUpRight size={18} className="text-cobalt transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
