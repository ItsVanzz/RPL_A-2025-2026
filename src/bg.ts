/* latar jaringan: node melayang, garis antar node dekat, paket data berjalan, kursor menarik node.
   Canvas 2D, tanpa dependency. Hemat untuk CPU lemah: 30 fps, DPR 1, jumlah node menyesuaikan layar dan core. */
export function startBg(reduce: boolean) {
  const cv = document.getElementById("bg") as HTMLCanvasElement | null;
  const c = cv?.getContext("2d");
  if (!cv || !c) return;

  type N = { x: number; y: number; vx: number; vy: number };
  type P = { a: number; b: number; t: number; v: number };
  const LINK = 150, FRAME = 1000 / 30;
  let w = 0, h = 0, nodes: N[] = [], pk: P[] = [];
  const mouse = { x: -999, y: -999 };
  let accent = "#3d8bff", line = "#1d3263";
  const readTokens = () => {
    const s = getComputedStyle(document.documentElement);
    accent = s.getPropertyValue("--accent").trim() || accent;
    line = s.getPropertyValue("--line").trim() || line;
  };

  function resize() {
    w = cv!.width = innerWidth; h = cv!.height = innerHeight;
    const weak = (navigator.hardwareConcurrency ?? 4) <= 2;
    const n = Math.min(weak ? 34 : 55, Math.round((w * h) / (weak ? 30000 : 22000)));
    nodes = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
    }));
    pk = [];
  }

  const near = (a: N, b: N) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2 < LINK * LINK;

  function spawn() {
    const a = Math.floor(Math.random() * nodes.length);
    const cand = nodes.map((_, i) => i).filter((i) => i !== a && near(nodes[a], nodes[i]));
    if (cand.length) pk.push({ a, b: cand[Math.floor(Math.random() * cand.length)], t: 0, v: 0.012 + Math.random() * 0.012 });
  }

  function draw() {
    c!.clearRect(0, 0, w, h);
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
      const dx = mouse.x - n.x, dy = mouse.y - n.y, d2 = dx * dx + dy * dy;
      if (d2 < 180 * 180 && d2 > 1) { const f = 0.012; n.x += dx * f; n.y += dy * f; }
    }
    c!.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      if (!near(a, b)) continue;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      c!.globalAlpha = (1 - d / LINK) * 0.55;
      c!.strokeStyle = line;
      c!.beginPath(); c!.moveTo(a.x, a.y); c!.lineTo(b.x, b.y); c!.stroke();
    }
    c!.fillStyle = accent;
    for (const n of nodes) {
      const m = Math.hypot(mouse.x - n.x, mouse.y - n.y);
      c!.globalAlpha = m < 180 ? 0.95 : 0.45;
      c!.beginPath(); c!.arc(n.x, n.y, m < 180 ? 3 : 2, 0, Math.PI * 2); c!.fill();
    }
    c!.globalAlpha = 1;
    pk = pk.filter((p) => {
      p.t += p.v;
      const a = nodes[p.a], b = nodes[p.b];
      if (p.t >= 1 || !near(a, b)) return false;
      c!.fillStyle = accent;
      c!.beginPath(); c!.arc(a.x + (b.x - a.x) * p.t, a.y + (b.y - a.y) * p.t, 2.6, 0, Math.PI * 2); c!.fill();
      return true;
    });
    if (pk.length < 7 && Math.random() < 0.12) spawn();
  }

  let last = 0, raf = 0;
  const loop = (t: number) => {
    raf = requestAnimationFrame(loop);
    if (t - last < FRAME) return;
    last = t; draw();
  };
  const run = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(loop); };

  readTokens(); resize();
  addEventListener("resize", resize);
  addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
  document.addEventListener("visibilitychange", run); // tab tersembunyi: berhenti
  // tema berganti: baca ulang warna
  new MutationObserver(readTokens).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  if (reduce) { draw(); return; } // gerakan dikurangi: satu frame statis
  run();
}
