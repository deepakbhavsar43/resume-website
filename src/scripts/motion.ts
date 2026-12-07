import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

export const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
export let lenis: Lenis | null = null;

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];

/** Scroll to a "#hash" target, smoothly through Lenis when it is running. */
export function scrollToHash(hash: string) {
  const target = hash === "#top" ? 0 : $(hash);
  if (target === null) return;
  if (lenis) lenis.scrollTo(target as HTMLElement | number, { duration: 1.4 });
  else if (typeof target === "number") window.scrollTo({ top: 0 });
  else target.scrollIntoView();
  history.replaceState(null, "", hash === "#top" ? location.pathname : hash);
}

export async function initMotion() {
  // In-page anchor links go through Lenis
  document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a || a.getAttribute("href") === "#") return;
    e.preventDefault();
    scrollToHash(a.getAttribute("href")!);
  });

  navBehaviour();

  if (reduceMotion) return; // content is already fully visible; skip all motion

  // ── Smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync ──
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  await document.fonts.ready; // split text only after fonts load, so line breaks are correct

  heroIntro();
  heroScrollOut();
  marqueeVelocity();
  scrubText();
  splitHeadings();
  sectionLines();
  counters();
  horizontalWork();
  timeline();
  reveals();
  footerName();

  ScrollTrigger.refresh();
}

// ── Hero: masked line-by-line reveal on load ─────────────────
function heroIntro() {
  const title = $("#hero-title")!;
  const split = SplitText.create(title, { type: "lines", mask: "lines", linesClass: "pb-[0.08em]" });
  const others = $$("[data-hero]").filter((el) => el !== title);

  gsap.set("[data-hero]", { visibility: "visible" });
  gsap
    .timeline({ defaults: { ease: "expo.out" } })
    .from(split.lines, { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.1)
    .from(others, { y: 24, autoAlpha: 0, duration: 1.2, stagger: 0.08 }, 0.5);
}

// ── Hero shrinks and fades as you scroll past it ─────────────
function heroScrollOut() {
  gsap.to("#hero-inner", {
    yPercent: -12,
    scale: 0.94,
    autoAlpha: 0.15,
    ease: "none",
    scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true },
  });
  gsap.to("#hero-canvas", {
    yPercent: 25,
    ease: "none",
    scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true },
  });
}

// ── Marquee speeds up, reverses and skews with scroll velocity ─
function marqueeVelocity() {
  const wrap = $("#marquee");
  const anim = $(".marquee-track")?.getAnimations()[0];
  if (!wrap || !anim) return;
  const skew = gsap.quickTo(wrap, "skewX", { duration: 0.5, ease: "power3" });
  let dir = 1;
  ScrollTrigger.create({
    onUpdate(self) {
      const v = self.getVelocity();
      if (self.direction) dir = self.direction;
      anim.playbackRate = dir * (1 + Math.min(Math.abs(v) / 400, 6));
      skew(gsap.utils.clamp(-8, 8, v / -250));
    },
  });
  // ease back to normal speed when scrolling stops
  gsap.ticker.add(() => {
    anim.playbackRate += (dir - anim.playbackRate) * 0.05;
  });
}

// ── About paragraph: words light up as you scroll ────────────
function scrubText() {
  $$("[data-scrub-text]").forEach((el) => {
    const split = SplitText.create(el, { type: "words" });
    gsap.fromTo(
      split.words,
      { opacity: 0.12 },
      {
        opacity: 1,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: true },
      },
    );
  });
}

// ── Section headings: masked line reveal when they enter ─────
function splitHeadings() {
  $$("[data-split]").forEach((el) => {
    const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "pb-[0.1em]" });
    gsap.from(split.lines, {
      yPercent: 110,
      duration: 1.2,
      stagger: 0.1,
      ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });
}

function sectionLines() {
  $$("[data-line]").forEach((el) =>
    gsap.from(el, { scaleX: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } }),
  );
}

// ── Stats count up from zero ─────────────────────────────────
function counters() {
  $$("[data-count]").forEach((el) => {
    const end = Number(el.dataset.count);
    const obj = { n: 0 };
    el.textContent = "0";
    gsap.to(obj, {
      n: end,
      duration: 2,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%" },
      onUpdate: () => (el.textContent = Math.round(obj.n).toLocaleString("en-IN")),
    });
  });
}

// ── Work: pinned section with a horizontally scrolling track (desktop only) ──
function horizontalWork() {
  const wrap = $("[data-hscroll]");
  const track = $("[data-htrack]");
  if (!wrap || !track) return;

  const mm = gsap.matchMedia();
  mm.add("(min-width: 1024px)", () => {
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: wrap,
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });
    // each card tilts slightly as it travels across the screen
    $$("[data-card]", track).forEach((card) =>
      gsap.fromTo(
        card,
        { rotate: 2, y: 30 },
        {
          rotate: -2,
          y: -10,
          ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
        },
      ),
    );
  });
  mm.add("(max-width: 1023px)", () => {
    ScrollTrigger.batch($$("[data-card]", track), {
      start: "top 90%",
      once: true,
      onEnter: (els) => gsap.from(els, { y: 50, autoAlpha: 0, duration: 1, stagger: 0.1, ease: "expo.out" }),
    });
  });
}

// ── Experience: timeline line draws itself; jobs slide in ────
function timeline() {
  const fill = $("[data-timeline-fill]");
  if (fill)
    gsap.to(fill, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: { trigger: "[data-timeline]", start: "top 65%", end: "bottom 65%", scrub: true },
    });
  $$("[data-job]").forEach((job) =>
    gsap.from(job, { y: 40, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: job, start: "top 85%" } }),
  );
}

// ── Generic fade-up for anything marked data-reveal ──────────
function reveals() {
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 90%",
    once: true,
    onEnter: (els) => gsap.from(els, { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.07, ease: "expo.out" }),
  });
}

function footerName() {
  gsap.to("[data-footer-name]", {
    yPercent: -30,
    ease: "none",
    scrollTrigger: { trigger: "footer", start: "top bottom", end: "bottom bottom", scrub: true },
  });
}

// ── Nav: hides on scroll down, returns on scroll up; highlights the current section ──
function navBehaviour() {
  const nav = $("#nav")!;
  let last = 0;
  addEventListener(
    "scroll",
    () => {
      const y = scrollY;
      const menuOpen = document.body.dataset.menu === "open";
      nav.style.transform = y > last && y > 200 && !menuOpen ? "translateY(-110%)" : "";
      last = y;
    },
    { passive: true },
  );

  const links = $$<HTMLAnchorElement>("[data-nav-link]");
  links.forEach((link) => {
    const section = $(link.getAttribute("href")!);
    if (!section) return;
    ScrollTrigger.create({
      trigger: section,
      start: "top 50%",
      end: "bottom 50%",
      onToggle: ({ isActive }) => {
        if (isActive) links.forEach((l) => (l.dataset.active = String(l === link)));
        else link.dataset.active = "false";
      },
    });
  });
}
