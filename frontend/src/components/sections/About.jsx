import SectionHeader from "@/components/sections/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { useCountUp } from "@/hooks/useCountUp";
import { STATS, ABOUT_NARRATIVE, MANIFESTO } from "@/data/content";

function StatBlock({ value, suffix, label, index }) {
  const { ref, value: v } = useCountUp(value, 2);
  return (
    <Reveal delay={index * 0.08} className="border-t border-ink/15 pt-5" data-testid={`stat-${index}`}>
      <div ref={ref} className="font-display font-extrabold tracking-tighter text-4xl md:text-5xl text-ink">
        {v.toLocaleString()}
        <span className="text-cobalt">{suffix}</span>
      </div>
      <p className="mt-2 text-sm text-ink-secondary leading-snug">{label}</p>
    </Reveal>
  );
}

export default function About() {
  return (
    <section id="about" data-testid="about-section" className="py-28 md:py-40 bg-bone">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <SectionHeader number="01" kicker="About" title="From WordPress to Web3 to LLM agents." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7 space-y-6">
            {ABOUT_NARRATIVE.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p className="text-lg md:text-xl text-ink-secondary leading-relaxed">{p}</p>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-x-8 gap-y-10">
            {STATS.map((s, i) => (
              <StatBlock key={i} {...s} index={i} />
            ))}
          </div>
        </div>

        {/* Manifesto chapters */}
        <div className="mt-28 grid grid-cols-1 md:grid-cols-3 gap-px bg-ink/10 border border-ink/10">
          {MANIFESTO.map((m, i) => (
            <Reveal key={m.n} delay={i * 0.1} className="bg-bone p-8 md:p-10" data-testid={`manifesto-${m.n}`}>
              <span className="font-mono-label text-cobalt text-sm">{m.n}</span>
              <h3 className="mt-4 font-display font-bold text-2xl tracking-tight leading-tight text-ink">{m.title}</h3>
              <p className="mt-4 text-ink-secondary leading-relaxed">{m.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
