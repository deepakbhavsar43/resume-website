import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import SectionHeader from "@/components/sections/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { CASE_STUDIES } from "@/data/content";

function DeepDive({ study, open, onOpenChange }) {
  if (!study) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-4xl w-[95vw] max-h-[90vh] overflow-y-auto p-0 bg-bone border-ink/10 rounded-2xl"
        data-testid="case-study-dialog"
      >
        <DialogTitle className="sr-only">{study.title}</DialogTitle>
        <DialogDescription className="sr-only">{study.label} — case study deep dive.</DialogDescription>
        <div className="relative aspect-[21/9] overflow-hidden rounded-t-2xl">
          <img src={study.image} alt={study.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 md:p-10">
            <p className="font-mono-label text-xs uppercase tracking-widest text-white/80 mb-2">{study.label}</p>
            <h3 className="font-display font-extrabold tracking-tighter text-3xl md:text-4xl text-white leading-none max-w-2xl">
              {study.title}
            </h3>
          </div>
        </div>

        <div className="p-6 md:p-10 space-y-8">
          <div className="flex items-baseline gap-4 border-b border-ink/10 pb-6">
            <span className="font-display font-extrabold tracking-tighter text-5xl md:text-6xl text-cobalt">{study.metric}</span>
            <span className="text-ink-secondary">{study.metricLabel}</span>
          </div>

          {study.note && (
            <p className="font-mono-label text-[11px] uppercase tracking-widest text-ink-tertiary -mt-3" data-testid="case-study-note">
              {study.note}
            </p>
          )}

          {[
            { k: "Problem", v: study.problem },
            { k: "Approach", v: study.approach },
          ].map((b) => (
            <div key={b.k}>
              <p className="font-mono-label text-xs uppercase tracking-widest text-cobalt mb-3">{b.k}</p>
              <p className="text-lg text-ink-secondary leading-relaxed">{b.v}</p>
            </div>
          ))}

          <div>
            <p className="font-mono-label text-xs uppercase tracking-widest text-cobalt mb-3">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {study.stack.map((t) => (
                <span key={t} className="font-mono-label text-xs border border-ink/15 px-3 py-1.5 rounded-full text-ink-secondary">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono-label text-xs uppercase tracking-widest text-cobalt mb-3">Impact</p>
            <ul className="space-y-2">
              {study.impact.map((imp) => (
                <li key={imp} className="flex items-start gap-3 text-ink-secondary">
                  <span className="text-cobalt mt-1">→</span>
                  <span>{imp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function CaseStudies() {
  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(false);

  const openStudy = (s) => {
    setActive(s);
    setOpen(true);
  };

  return (
    <section id="work" data-testid="case-studies-section" className="py-28 md:py-40 bg-surface">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <SectionHeader number="02" kicker="Selected Case Studies" title="Deep dives where the numbers moved." />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {CASE_STUDIES.map((s, i) => (
            <Reveal key={s.id} delay={(i % 2) * 0.1}>
              <button
                onClick={() => openStudy(s)}
                data-testid={`case-study-card-${s.id}`}
                className="group text-left w-full h-full bg-bone border border-ink/10 rounded-2xl overflow-hidden hover:border-ink/40 transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <motion.img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                  />
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono-label text-xs uppercase tracking-widest text-ink-tertiary">{s.label}</span>
                    <ArrowUpRight size={20} className="text-ink-tertiary transition-all group-hover:text-cobalt group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight leading-tight text-ink mb-4">
                    {s.title}
                  </h3>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display font-extrabold text-3xl text-cobalt">{s.metric}</span>
                    <span className="text-sm text-ink-secondary">{s.metricLabel}</span>
                  </div>
                  {s.note && (
                    <p className="mt-4 font-mono-label text-[10px] uppercase tracking-widest text-ink-tertiary">{s.note}</p>
                  )}
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <DeepDive study={active} open={open} onOpenChange={setOpen} />
    </section>
  );
}
