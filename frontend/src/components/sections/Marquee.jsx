import { MARQUEE_ITEMS } from "@/data/content";

export default function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="border-y border-ink/10 py-6 md:py-8 overflow-hidden bg-surface" data-testid="marquee">
      <div className="flex whitespace-nowrap animate-marquee">
        {items.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="font-display font-extrabold tracking-tighter text-3xl md:text-5xl text-ink px-6 md:px-10">
              {item}
            </span>
            <span className="text-cobalt text-2xl md:text-4xl">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}
