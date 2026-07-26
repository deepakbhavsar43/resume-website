import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, FileText } from "lucide-react";
import { MaskLine } from "@/components/motion/Reveal";
import ParticleField from "@/components/ParticleField";
import { PROFILE } from "@/data/content";

export default function Hero({ onHire, onResume }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      ref={ref}
      id="hero"
      data-testid="hero-section"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 overflow-hidden"
    >
      <ParticleField className="absolute inset-0 w-full h-full opacity-70" />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <motion.div style={{ y: yText }} className="lg:col-span-8">
          {/* availability badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2.5 bg-surface border border-ink/10 rounded-full pl-3 pr-4 py-2 mb-8"
            data-testid="availability-badge"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="font-mono-label text-[11px] uppercase tracking-widest text-ink-secondary">
              {PROFILE.availability}
            </span>
          </motion.div>

          <h1 className="font-display font-extrabold tracking-tighter leading-[0.92] text-ink text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
            <MaskLine delay={0.25}>Blockchain</MaskLine>
            <MaskLine delay={0.38}>
              <span className="text-cobalt">&amp;</span> GenAI
            </MaskLine>
            <MaskLine delay={0.51}>Engineer.</MaskLine>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-8 max-w-xl text-lg md:text-xl text-ink-secondary leading-relaxed"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={onHire}
              data-testid="hero-hire-btn"
              className="group inline-flex items-center gap-2 bg-cobalt text-white px-7 py-4 rounded-full font-medium transition-transform hover:scale-[0.97]"
            >
              Hire Me
              <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              onClick={onResume}
              data-testid="hero-resume-btn"
              className="group inline-flex items-center gap-2 border border-ink/20 text-ink px-7 py-4 rounded-full font-medium hover:border-ink transition-colors"
            >
              <FileText size={18} />
              View Resume
            </button>
          </motion.div>
        </motion.div>

        {/* avatar */}
        <motion.div style={{ y: yImg }} className="lg:col-span-4 hidden lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 1, ease: [0.19, 1, 0.22, 1] }}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-ink/10"
          >
            <img
              src={PROFILE.avatar}
              alt="Abstract 3D avatar"
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-bone/85 backdrop-blur-md border border-ink/10 rounded-xl px-4 py-3">
              <p className="font-mono-label text-[10px] uppercase tracking-widest text-ink-tertiary">Currently</p>
              <p className="font-display font-bold text-ink">GenAI Lead · Freelance</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-6 md:left-10 font-mono-label text-[10px] uppercase tracking-widest text-ink-tertiary">
        Scroll to explore ↓
      </div>
    </section>
  );
}
