import SectionHeader from "@/components/sections/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { SKILL_GROUPS } from "@/data/content";

export default function Skills() {
  return (
    <section id="skills" data-testid="skills-section" className="py-28 md:py-40 bg-surface">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <SectionHeader number="04" kicker="Tech Stack" title="The tools I reach for." />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {/* dominant rep stat block */}
          <Reveal className="lg:col-span-4 bg-ink text-bone rounded-2xl p-8 md:p-10 flex flex-col justify-between min-h-[220px]" data-testid="skills-rep-block">
            <span className="font-mono-label text-xs uppercase tracking-widest text-bone/60">Stack Overflow</span>
            <div>
              <div className="font-display font-extrabold tracking-tighter text-5xl md:text-6xl">
                8,890<span className="text-cobalt">+</span>
              </div>
              <p className="mt-2 text-bone/70">reputation across blockchain &amp; Python tags</p>
            </div>
          </Reveal>

          {SKILL_GROUPS.map((g, i) => (
            <Reveal
              key={g.title}
              delay={i * 0.05}
              className={`bg-bone border border-ink/10 rounded-2xl p-6 md:p-7 ${
                i === 0 ? "lg:col-span-8" : i % 3 === 0 ? "lg:col-span-6" : "lg:col-span-6"
              }`}
              data-testid={`skill-group-${i}`}
            >
              <h3 className="font-mono-label text-xs uppercase tracking-widest text-cobalt mb-4">{g.title}</h3>
              <div className="flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <span key={s} className="text-sm border border-ink/15 px-3 py-1.5 rounded-full text-ink hover:border-ink/50 hover:bg-surface transition-colors">
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
