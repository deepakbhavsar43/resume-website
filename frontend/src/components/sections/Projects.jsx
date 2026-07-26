import SectionHeader from "@/components/sections/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { PROJECTS } from "@/data/content";
import { Github } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" data-testid="projects-section" className="py-28 md:py-40 bg-bone">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <SectionHeader number="05" kicker="Selected Projects" title="Smaller builds & experiments." />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/10 border border-ink/10">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.06} className="bg-bone">
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className="group p-7 md:p-8 h-full flex flex-col cursor-pointer"
                data-testid={`project-${i}`}
              >
                <div className="flex items-start justify-between mb-6">
                  <span className="font-mono-label text-[11px] uppercase tracking-widest text-cobalt border border-cobalt/30 px-2.5 py-1 rounded-full">
                    {p.tag}
                  </span>
                  <Github size={18} className="text-ink-tertiary transition-all group-hover:text-cobalt group-hover:scale-110" />
                </div>
                <h3 className="font-display font-bold text-xl tracking-tight text-ink mb-2 group-hover:text-cobalt transition-colors">{p.title}</h3>
                <p className="text-sm text-ink-secondary leading-relaxed flex-1">{p.desc}</p>
                <span className="mt-5 font-mono-label text-[11px] uppercase tracking-widest text-ink-tertiary group-hover:text-ink transition-colors">
                  View on GitHub →
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
