// A lightweight 2D-canvas network: drifting nodes, links between neighbours,
// a cursor that pulls nearby nodes, and small "packets" travelling along links.
// It stops drawing when off-screen or the tab is hidden, and draws one still frame for reduced motion.

type Node = { x: number; y: number; vx: number; vy: number; r: number };
type Packet = { a: number; b: number; t: number; speed: number };

export function initHeroCanvas(reduceMotion: boolean) {
  const canvas = document.getElementById("hero-canvas") as HTMLCanvasElement | null;
  if (!canvas) return;
  const ctx = canvas.getContext("2d")!;

  const LINK = 140;
  const MOUSE_R = 180;
  let w = 0, h = 0, dpr = 1;
  let nodes: Node[] = [];
  let packets: Packet[] = [];
  let colors = readColors();
  const mouse = { x: -9999, y: -9999, active: false };
  let running = false;
  let raf = 0;

  function readColors() {
    const cs = getComputedStyle(document.documentElement);
    return { fg: cs.getPropertyValue("--fg").trim(), accent: cs.getPropertyValue("--accent").trim() };
  }

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas!.clientWidth;
    h = canvas!.clientHeight;
    canvas!.width = w * dpr;
    canvas!.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(120, Math.round((w * h) / 13000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.4 + 0.6,
    }));
    packets = [];
    if (!running) draw();
  }

  function spawnPacket() {
    const a = (Math.random() * nodes.length) | 0;
    let best = -1, bestD = LINK;
    for (let i = 0; i < nodes.length; i++) {
      if (i === a) continue;
      const d = Math.hypot(nodes[i].x - nodes[a].x, nodes[i].y - nodes[a].y);
      if (d < bestD) { bestD = d; best = i; }
    }
    if (best >= 0) packets.push({ a, b: best, t: 0, speed: 0.008 + Math.random() * 0.012 });
  }

  function step() {
    for (const n of nodes) {
      if (mouse.active) {
        const dx = mouse.x - n.x, dy = mouse.y - n.y;
        const d = Math.hypot(dx, dy);
        if (d < MOUSE_R && d > 1) {
          const f = (1 - d / MOUSE_R) * 0.02;
          n.vx += dx * f * 0.05;
          n.vy += dy * f * 0.05;
        }
      }
      n.vx *= 0.985;
      n.vy *= 0.985;
      // keep a little drift so the field never freezes
      if (Math.abs(n.vx) < 0.05) n.vx += (Math.random() - 0.5) * 0.02;
      if (Math.abs(n.vy) < 0.05) n.vy += (Math.random() - 0.5) * 0.02;
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    }
    if (packets.length < 14 && Math.random() < 0.08) spawnPacket();
    packets = packets.filter((p) => (p.t += p.speed) < 1);
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK) {
          ctx.globalAlpha = (1 - d / LINK) * 0.22;
          ctx.strokeStyle = colors.fg;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      if (mouse.active) {
        const d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (d < MOUSE_R) {
          ctx.globalAlpha = (1 - d / MOUSE_R) * 0.6;
          ctx.strokeStyle = colors.accent;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }
    ctx.fillStyle = colors.fg;
    for (const n of nodes) {
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = colors.accent;
    for (const p of packets) {
      const a = nodes[p.a], b = nodes[p.b];
      if (!a || !b) continue;
      ctx.globalAlpha = Math.sin(p.t * Math.PI);
      ctx.beginPath();
      ctx.arc(a.x + (b.x - a.x) * p.t, a.y + (b.y - a.y) * p.t, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function loop() {
    step();
    draw();
    raf = requestAnimationFrame(loop);
  }
  function start() {
    if (running || reduceMotion) return;
    running = true;
    raf = requestAnimationFrame(loop);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  resize();
  new ResizeObserver(() => resize()).observe(canvas);
  new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop())).observe(canvas);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  document.addEventListener("themechange", () => {
    colors = readColors();
    if (!running) draw();
  });

  const hero = canvas.parentElement!;
  hero.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
    mouse.active = true;
  });
  hero.addEventListener("pointerleave", () => (mouse.active = false));
}
