import { MaskLineInView } from "@/components/motion/Reveal";

// Numbered manifesto chapter header — asymmetric big number
export default function SectionHeader({ number, kicker, title, className = "" }) {
  return (
    <div className={`mb-14 md:mb-20 ${className}`}>
      <div className="flex items-baseline gap-4 mb-4">
        <span className="font-mono-label text-cobalt text-sm md:text-base">{number}.</span>
        <span className="font-mono-label text-xs uppercase tracking-widest text-ink-tertiary">{kicker}</span>
      </div>
      <h2 className="font-display font-extrabold tracking-tighter leading-[0.95] text-ink text-4xl sm:text-5xl lg:text-6xl max-w-4xl">
        <MaskLineInView>{title}</MaskLineInView>
      </h2>
    </div>
  );
}
