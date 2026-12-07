import gsap from "gsap";
import { lenis, reduceMotion, scrollToHash } from "./motion";

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

// ── Theme: circular reveal from the click point (View Transitions API) ──
export function toggleTheme(origin?: { x: number; y: number }) {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  const apply = () => {
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
    document.dispatchEvent(new Event("themechange"));
  };
  if (!document.startViewTransition || reduceMotion) return apply();

  const x = origin?.x ?? innerWidth - 40;
  const y = origin?.y ?? 40;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = document.startViewTransition(apply);
  transition.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 700, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
}

function themeButton() {
  $("#theme-toggle")?.addEventListener("click", (e) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  });
}

// ── Mobile menu ──────────────────────────────────────────────
function mobileMenu() {
  const btn = $("#menu-toggle");
  const menu = $("#mobile-menu");
  if (!btn || !menu) return;
  const links = $$("[data-mobile-link]");
  const set = (open: boolean) => {
    document.body.dataset.menu = open ? "open" : "";
    btn.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-hidden", String(!open));
    menu.classList.toggle("opacity-0", !open);
    menu.classList.toggle("pointer-events-none", !open);
    links.forEach((l) => (l.tabIndex = open ? 0 : -1));
    open ? lenis?.stop() : lenis?.start();
    if (open && !reduceMotion) gsap.from(links, { y: 40, autoAlpha: 0, stagger: 0.05, duration: 0.8, ease: "expo.out" });
  };
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  links.forEach((l) => l.addEventListener("click", () => set(false)));
  addEventListener("keydown", (e) => e.key === "Escape" && set(false));
}

// ── Command palette (Ctrl/⌘ + K) ─────────────────────────────
function palette() {
  const dialog = $<HTMLDialogElement>("#palette");
  const input = $<HTMLInputElement>("#palette-input");
  if (!dialog || !input) return;
  const items = $$("[data-action]", dialog);
  let visible = items;
  let index = 0;

  const highlight = () =>
    visible.forEach((el, i) => {
      el.setAttribute("aria-selected", String(i === index));
      if (i === index) el.scrollIntoView({ block: "nearest" });
    });
  const filter = () => {
    const q = input.value.trim().toLowerCase();
    visible = items.filter((el) => {
      const show = el.dataset.label!.includes(q);
      el.hidden = !show;
      return show;
    });
    index = 0;
    highlight();
  };
  const open = () => {
    if (dialog.open) return;
    input.value = "";
    filter();
    dialog.showModal();
    lenis?.stop();
  };
  const close = () => dialog.open && dialog.close();
  dialog.addEventListener("close", () => lenis?.start());

  const run = (el?: HTMLElement) => {
    if (!el) return;
    const { action, value = "" } = el.dataset;
    close();
    lenis?.start(); // the dialog's "close" event fires async, so resume smooth scroll before scrolling
    if (action === "goto") scrollToHash(value);
    if (action === "theme") toggleTheme();
    if (action === "copy") copy(value);
    if (action === "link") window.open(value, "_blank", "noopener");
  };

  addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      dialog.open ? close() : open();
    }
  });
  $$("[data-palette-open]").forEach((b) => b.addEventListener("click", open));
  input.addEventListener("input", filter);
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") index = (index + 1) % Math.max(visible.length, 1);
    else if (e.key === "ArrowUp") index = (index - 1 + visible.length) % Math.max(visible.length, 1);
    else if (e.key === "Enter") return run(visible[index]);
    else return;
    e.preventDefault();
    highlight();
  });
  items.forEach((el) => {
    el.addEventListener("click", () => run(el));
    el.addEventListener("pointermove", () => {
      index = visible.indexOf(el);
      highlight();
    });
  });
  dialog.addEventListener("click", (e) => e.target === dialog && close()); // click on backdrop

  // show the right shortcut for Mac users
  if (/Mac|iPhone|iPad/.test(navigator.platform)) $$("[data-palette-open] kbd").forEach((k) => (k.textContent = "⌘ K"));
}

// ── Copy email ───────────────────────────────────────────────
async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    location.href = `mailto:${text}`;
    return;
  }
  $$("[data-copy-label]").forEach((l) => {
    l.textContent = "copied ✓";
    setTimeout(() => (l.textContent = "copy"), 1800);
  });
}
function copyButtons() {
  $$("[data-copy]").forEach((b) => b.addEventListener("click", () => copy(b.dataset.copy!)));
}

// ── Pointer effects: custom cursor, magnetic buttons, spotlight cards ──
function pointerFx() {
  $$(".spotlight").forEach((el) =>
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    }),
  );

  if (!finePointer || reduceMotion) return;

  $$("[data-magnetic]").forEach((el) => {
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.4);
    });
    el.addEventListener("pointerleave", () => {
      xTo(0);
      yTo(0);
    });
  });

  const cursor = $("#cursor")!;
  const dot = $("#cursor-dot")!;
  const ring = $("[data-cursor-ring]", cursor)!;
  cursor.classList.remove("hidden");
  dot.classList.remove("hidden");
  gsap.set([cursor, dot], { autoAlpha: 0 });
  addEventListener("pointermove", () => gsap.to([cursor, dot], { autoAlpha: 1, duration: 0.3 }), { once: true });
  const rx = gsap.quickTo(cursor, "x", { duration: 0.45, ease: "power3" });
  const ry = gsap.quickTo(cursor, "y", { duration: 0.45, ease: "power3" });
  addEventListener("pointermove", (e) => {
    rx(e.clientX);
    ry(e.clientY);
    gsap.set(dot, { x: e.clientX, y: e.clientY });
  });
  // the ring grows over anything clickable
  document.addEventListener("pointerover", (e) => {
    const hot = (e.target as Element).closest("a, button, [data-action], input, textarea");
    ring.classList.toggle("!size-16", !!hot);
    ring.classList.toggle("!bg-accent/10", !!hot);
    ring.classList.toggle("!border-accent", !!hot);
  });
  document.addEventListener("pointerleave", () => gsap.to([cursor, dot], { autoAlpha: 0 }));
  document.addEventListener("pointerenter", () => gsap.to([cursor, dot], { autoAlpha: 1 }));
}

// ── Contact form: Web3Forms when a key is set, otherwise a mailto: fallback ──
function contactForm() {
  const form = $<HTMLFormElement>("#contact-form");
  if (!form) return;
  const status = $("[data-form-status]", form)!;
  const button = $<HTMLButtonElement>('button[type="submit"]', form)!;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      status.textContent = "Please fill in your name, a valid email and a message.";
      form.reportValidity();
      return;
    }
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const key = form.dataset.key;

    if (!key) {
      const body = `${data.message}\n\n${data.name} · ${data.email}`;
      location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(`Hello from ${data.name}`)}&body=${encodeURIComponent(body)}`;
      return;
    }

    button.disabled = true;
    status.textContent = "Sending…";
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: `Portfolio message from ${data.name}`,
          from_name: "Portfolio contact form",
          name: data.name,
          email: data.email,
          message: data.message,
          botcheck: data.botcheck ?? "",
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      form.reset();
      status.textContent = "Thanks, your message is on its way. I'll reply soon.";
    } catch {
      status.textContent = `Something went wrong. Please email me directly at ${form.dataset.email}.`;
    } finally {
      button.disabled = false;
    }
  });
}

// ── Live local time in the footer ────────────────────────────
function clock() {
  const el = $<HTMLTimeElement>("#local-time");
  if (!el) return;
  const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: el.dataset.tz });
  const tick = () => (el.textContent = fmt.format(new Date()));
  tick();
  setInterval(tick, 15_000);
}

export function initUI() {
  themeButton();
  mobileMenu();
  palette();
  copyButtons();
  pointerFx();
  contactForm();
  clock();
}
