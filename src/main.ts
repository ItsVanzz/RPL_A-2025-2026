import "./style.css";
import { startBg } from "./bg";
import { NAV, MEMBERS, URUTAN, HOPS, GALLERY, STACK, PLAYLIST } from "./data";

const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/* tema */
const root = document.documentElement;
try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch { /* storage diblokir */ }
$("#themeBtn").addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch { /* storage diblokir */ }
  drawGallery();
});

/* navigasi */
$("#navDesktop").innerHTML = NAV.map(([id, label]) =>
  `<li><a href="#${id}" class="block rounded-md px-2.5 py-1.5 text-sm font-medium text-muted no-underline hover:bg-surface hover:text-fg">${label}</a></li>`).join("");
$("#navMobileList").innerHTML = NAV.map(([id, label], i) =>
  `<li><a href="#${id}" class="flex gap-3 border-b border-line/60 py-3 text-fg no-underline last:border-0"><span class="font-mono text-xs text-accent">${String(i + 1).padStart(2, "0")}</span>${label}</a></li>`).join("");
const menuBtn = $("#menuBtn"), navMobile = $("#navMobile");
const setMenu = (open: boolean) => { navMobile.hidden = !open; menuBtn.setAttribute("aria-expanded", String(open)); };
menuBtn.addEventListener("click", () => setMenu(!!navMobile.hidden));
navMobile.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) setMenu(false); });

/* chip: satu fungsi untuk peran dan hari */
function chips(el: HTMLElement, items: readonly string[], initial: string, onPick: (v: string) => void) {
  el.innerHTML = items.map((v) =>
    `<button type="button" class="chip" data-v="${esc(v)}" aria-pressed="${v === initial}">${esc(v)}</button>`).join("");
  el.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>(".chip");
    if (!b) return;
    el.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
    onPick(b.dataset.v!);
  });
}

/* taruna */
$("#statMembers").textContent = String(MEMBERS.length);
const mState = { role: "Semua", q: "" };
chips($("#roleChips"), ["Semua", "Pengurus", "Taruna"], mState.role, (v) => { mState.role = v; renderMembers(); });
$<HTMLInputElement>("#memberSearch").addEventListener("input", (e) => {
  mState.q = (e.target as HTMLInputElement).value.toLowerCase();
  renderMembers();
});
/* foto profil: taruh public/foto/<nama huruf kecil, spasi jadi strip>.jpg (contoh: abel-yustianti.jpg). Tanpa file, tampil inisial. */
const initials = (n: string) => { const w = n.split(" "); return (w[0][0] + (w[1]?.[0] ?? w[0][1] ?? "")).toUpperCase(); };
const avatar = (n: string) =>
  `${esc(initials(n))}<img src="/foto/${encodeURIComponent(n.toLowerCase().replace(/\s+/g, "-"))}.jpg" alt="" width="96" height="96" loading="lazy" decoding="async" class="absolute inset-0 size-full object-cover" onerror="this.remove()">`;
const track = $("#members"), pr = $<HTMLDialogElement>("#profile");
const CARD = 220 + 16; // lebar kartu + jarak, sama dengan .cf-card
let shown: (typeof MEMBERS)[number][] = [], cfCur = 0;
const goTo = (i: number, smooth = true) => {
  const c = track.children[i] as HTMLElement | undefined;
  if (c) track.scrollTo({ left: c.offsetLeft + c.offsetWidth / 2 - track.clientWidth / 2, behavior: smooth && !reduce ? "smooth" : "auto" });
};
/* efek coverflow: jarak ke tengah menentukan skala, opasitas, blur */
function flow() {
  const mid = track.scrollLeft + track.clientWidth / 2;
  let best = 0, bd = Infinity;
  [...track.children].forEach((el, i) => {
    const c = el as HTMLElement, d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) / CARD, a = Math.min(d, 3);
    c.style.setProperty("--s", String(1.06 - 0.1 * a));
    c.style.setProperty("--o", String(1 - 0.22 * a));
    c.style.setProperty("--r", `${(Math.sign(c.offsetLeft + c.offsetWidth / 2 - mid) * -Math.min(d, 2) * 16).toFixed(1)}deg`);
    c.style.setProperty("--b", a < 0.7 ? "0px" : `${(a * 1.1).toFixed(1)}px`); // blur hanya untuk kartu samping, hemat GPU
    if (d < bd) { bd = d; best = i; }
  });
  cfCur = best;
  [...track.children].forEach((el, i) => el.classList.toggle("is-center", i === best));
  $("#cfPos").textContent = shown.length ? `${best + 1} / ${shown.length}` : "0 / 0";
}
function openProfile(i: number) {
  const [n, r, k, nit, h, ab] = shown[i];
  $("#prAvatar").innerHTML = avatar(n);
  $("#prName").textContent = n;
  $("#prRole").textContent = r;
  $("#prNo").textContent = `#${String(ab).padStart(2, "0")}`;
  $("#prQuote").textContent = k ? `“${k}”` : "Belum diisi";
  $("#prNit").textContent = nit;
  $("#prHobi").textContent = h || "Belum diisi";
  pr.showModal();
}
function renderMembers() {
  shown = MEMBERS.filter(([n, r]) =>
    (mState.role === "Semua" || (mState.role === "Pengurus" ? r !== "Taruna" : r === "Taruna")) &&
    n.toLowerCase().includes(mState.q));
  if (mState.role === "Pengurus") shown.sort((a, b) => URUTAN.indexOf(a[1]) - URUTAN.indexOf(b[1]));
  $("#memberCount").textContent = `menampilkan ${shown.length} dari ${MEMBERS.length} taruna`;
  track.innerHTML = shown.length
    ? shown.map(([n, r, k, nit, h, ab], i) => `
      <button type="button" data-i="${i}" class="card cf-card grid justify-items-center gap-2 px-4 pb-4 pt-3 text-center" aria-label="${esc(n)}, ${esc(r)}">
        <span class="flex w-full justify-between font-mono text-[11px] text-muted"><span class="rounded-full bg-surface2 px-2 py-0.5">#${String(ab).padStart(2, "0")}</span><span class="rounded-full bg-surface2 px-2 py-0.5 uppercase">${esc(r.slice(0, 3))}</span></span>
        <span class="relative mt-1 grid size-24 place-items-center overflow-hidden rounded-full border-2 border-line bg-surface2 font-display text-2xl font-extrabold text-accent" aria-hidden="true">${avatar(n)}</span>
        <span class="line-clamp-2 min-h-[2.5em] font-display text-[15px] font-extrabold leading-tight">${esc(n)}</span>
        <span class="font-mono text-xs text-muted">NIT: ${nit}</span>
        <span class="font-mono text-[11px] text-muted">${esc(h || "hobi belum diisi")}</span>
        <span class="line-clamp-2 min-h-[2.6em] text-[13px] italic ${k ? "text-link" : "text-muted"}">${k ? `“${esc(k)}”` : "belum ada kata-kata"}</span>
        <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-link">→ Lihat profil</span>
      </button>`).join("")
    : `<p class="mx-auto py-10 font-mono text-sm text-muted">Tidak ada taruna dengan nama itu. Coba kata kunci lain atau pilih Semua.</p>`;
  track.scrollLeft = 0;
  flow();
  if (!reduce) track.animate([{ opacity: 0, translate: "0 18px" }, { opacity: 1, translate: "0 0" }], { duration: 420, easing: "cubic-bezier(.2,.7,.2,1)" });
}
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let fr = 0;
track.addEventListener("scroll", () => { cancelAnimationFrame(fr); fr = requestAnimationFrame(flow); }, { passive: true });
track.addEventListener("click", (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>("[data-i]");
  if (!b) return;
  const i = Number(b.dataset.i);
  i === cfCur ? openProfile(i) : goTo(i);
});
track.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") { e.preventDefault(); goTo(Math.min(cfCur + 1, shown.length - 1)); }
  if (e.key === "ArrowLeft") { e.preventDefault(); goTo(Math.max(cfCur - 1, 0)); }
  if (e.key === "Enter" && shown.length) openProfile(cfCur);
});
$("#cfPrev").addEventListener("click", () => goTo(Math.max(cfCur - 1, 0)));
$("#cfNext").addEventListener("click", () => goTo(Math.min(cfCur + 1, shown.length - 1)));
$("#prClose").addEventListener("click", () => pr.close());
pr.addEventListener("click", (e) => { if (e.target === pr) pr.close(); });
addEventListener("resize", flow);
renderMembers();

/* perjalanan */
const now = new Date();
const fmt = (d: string) => new Date(d).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
$("#hops").innerHTML = HOPS.map(([d, t, p], i) => {
  const upcoming = new Date(d) > now;
  return `<li style="--d:${i}" class="rv grid grid-cols-[28px_1fr] gap-x-3.5 gap-y-1 border-dashed border-line px-[18px] py-3.5 not-first:border-t sm:grid-cols-[36px_110px_1fr]">
    <span class="text-[13px] text-muted">${i + 1}</span>
    <time datetime="${d}" class="text-[13px] tabular-nums ${upcoming ? "text-link" : "text-accent"} sm:col-start-2">${upcoming ? "* " : ""}${fmt(d)}</time>
    <div class="col-start-2 sm:col-start-3 sm:row-start-1"><h3 class="font-body text-base font-bold">${esc(t)}</h3><p class="mt-1 font-body text-[14.5px] text-muted">${esc(p)}</p></div>
  </li>`;
}).join("");

/* galeri: satu kartu = satu album. Kartu menampilkan foto pertama, lightbox menggeser semua foto di album.
   Kotak penanda di canvas ditimpa <img> kalau file fotonya ada. */
const tok = (n: string) => getComputedStyle(root).getPropertyValue(n).trim();
function paint(cv: HTMLCanvasElement, i: number, name: string) {
  const c = cv.getContext("2d")!, w = cv.width, h = cv.height;
  c.fillStyle = tok("--surface-2"); c.fillRect(0, 0, w, h);
  c.strokeStyle = tok("--line"); c.lineWidth = Math.max(1, w / 300);
  const step = w / 12;
  for (let x = -h; x < w; x += step) { c.beginPath(); c.moveTo(x + ((i % 3) * step) / 3, 0); c.lineTo(x + h + ((i % 3) * step) / 3, h); c.stroke(); }
  c.fillStyle = tok("--accent"); c.globalAlpha = 0.9;
  c.beginPath(); c.arc(w * (0.25 + (0.5 * ((i * 37) % 10)) / 10), h * 0.42, Math.min(w, h) * 0.12, 0, Math.PI * 2); c.fill();
  c.globalAlpha = 1; c.fillStyle = tok("--muted");
  c.font = `${Math.round(w / 34)}px "JetBrains Mono", monospace`;
  c.fillText(name.split("/").pop() ?? "", w * 0.05, h * 0.12);
}
const gal = $("#gallery"), lb = $<HTMLDialogElement>("#lightbox");
let al = 0, ph = 0; // album dan foto yang sedang dibuka di lightbox
gal.innerHTML = GALLERY.map(([cap, fotos], i) => `
  <button type="button" data-i="${i}" aria-label="Buka album ${esc(cap)}, ${fotos.length} foto" style="--d:${i}" class="rv group relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-lg border border-line bg-surface2 p-0 ${i === 0 || i === 5 ? "md:col-span-2 md:aspect-auto" : ""}">
    <canvas width="600" height="450" class="absolute inset-0 size-full transition-transform duration-500 ease-out group-hover:scale-105"></canvas>
    <img src="${fotos[0]}" alt="" loading="lazy" decoding="async" class="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" onerror="this.remove()">
    <span class="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-black/70 px-3 py-2 text-left font-mono text-xs text-white"><span class="truncate">${esc(cap)}</span><span class="shrink-0 text-link">${fotos.length} foto</span></span>
  </button>`).join("");
function showLb(i: number) {
  const [cap, fotos] = GALLERY[al];
  ph = (i + fotos.length) % fotos.length;
  paint($<HTMLCanvasElement>("#lbCanvas"), al, fotos[ph]);
  $("#lbCap").textContent = `${cap} · ${ph + 1}/${fotos.length}`;
  const img = $<HTMLImageElement>("#lbImg");
  img.hidden = true;
  img.onload = () => { img.hidden = false; };
  img.alt = `${cap}, foto ${ph + 1}`;
  img.src = fotos[ph];
}
function drawGallery() {
  gal.querySelectorAll<HTMLCanvasElement>("canvas").forEach((cv, i) => paint(cv, i, GALLERY[i][1][0]));
  if (lb.open) showLb(ph);
}
gal.addEventListener("click", (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>("button[data-i]");
  if (!b) return;
  al = Number(b.dataset.i); showLb(0); lb.showModal();
});
$("#lbPrev").onclick = () => showLb(ph - 1);
$("#lbNext").onclick = () => showLb(ph + 1);
$("#lbClose").onclick = () => lb.close();
lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
lb.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") showLb(ph - 1); if (e.key === "ArrowRight") showLb(ph + 1); });
drawGallery();
document.fonts?.ready.then(drawGallery);

/* kontak: belum terhubung ke server */
const msg = $<HTMLTextAreaElement>("#fMsg");
msg.addEventListener("input", () => { $("#charCount").textContent = `${msg.value.length} / 1000`; });
$<HTMLFormElement>("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.currentTarget as HTMLFormElement, out = $("#formMsg");
  if (!f.checkValidity()) {
    const bad = [...f.elements].find((x): x is HTMLInputElement | HTMLTextAreaElement =>
      (x instanceof HTMLInputElement || x instanceof HTMLTextAreaElement) && !x.checkValidity())!;
    out.className = "m-0 font-mono text-[13px] text-accent";
    out.textContent = bad.type === "email" && bad.value ? "Format email belum benar, contoh: nama@contoh.com" : `Kolom ${bad.name} masih kosong.`;
    bad.focus(); return;
  }
  out.className = "m-0 font-mono text-[13px] text-ok";
  out.textContent = "Mode contoh: form ini belum terhubung ke server, jadi pesan belum terkirim.";
});

/* animasi */
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/* judul: tiap kata naik dari balik topeng (CSS .sw) */
function splitWords(el: HTMLElement) {
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes: Text[] = [];
  for (let n = w.nextNode(); n; n = w.nextNode()) nodes.push(n as Text);
  let k = 0;
  nodes.forEach((t) => {
    const f = document.createDocumentFragment();
    (t.textContent ?? "").split(/(\s+)/).forEach((part) => {
      if (!part.trim()) { f.append(part); return; }
      const o = document.createElement("span"), i = document.createElement("i");
      o.className = "sw-w"; i.textContent = part; i.style.setProperty("--w", String(k++));
      o.append(i); f.append(o);
    });
    t.replaceWith(f);
  });
  el.classList.add("sw");
}
document.querySelectorAll<HTMLElement>("h1, .h2").forEach(splitWords);
requestAnimationFrame(() => requestAnimationFrame(() => $("h1").classList.add("go")));

/* scroll reveal: header seksi dulu, isi menyusul */
document.querySelectorAll<HTMLElement>(".sec .wrap").forEach((w) =>
  [...w.children].forEach((el, i) => { el.classList.add("rv"); (el as HTMLElement).style.setProperty("--d", String(i)); }));
const reveal = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in"); reveal.unobserve(e.target);
}), { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".rv").forEach((el) => reveal.observe(el));

/* progres scroll */
const bar = $("#bar"); let tick = false;
addEventListener("scroll", () => {
  if (tick) return; tick = true;
  requestAnimationFrame(() => {
    const m = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${m > 0 ? Math.min(1, scrollY / m) : 0})`; tick = false;
  });
}, { passive: true });

/* scrollspy */
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>("#navDesktop a")];
const spy = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) navLinks.forEach((a) => a.setAttribute("aria-current", String(a.hash === `#${e.target.id}`)));
}), { rootMargin: "-45% 0px -50% 0px" });
NAV.forEach(([id]) => spy.observe($(`#${id}`)));

/* count-up statistik */
function countUp(el: HTMLElement, to: number) {
  if (reduce) return;
  const t0 = performance.now();
  const step = (t: number) => {
    const p = Math.min(1, (t - t0) / 900);
    el.textContent = String(Math.round(to * (1 - (1 - p) ** 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
countUp($("#statMembers"), MEMBERS.length);

/* marquee stack: 4 salinan */
const stackItem = (s: string) => `<span class="whitespace-nowrap pr-10">${esc(s)}<b class="pl-10 font-normal text-accent">◆</b></span>`;
$("#marqueeTrack").innerHTML = Array(4).fill(STACK.map(stackItem).join("")).join("");

/* terminal hero: baris perintah diketik dengan kursor, output muncul bertahap, lalu diulang */
async function typeTerm() {
  const pre = $("#term");
  const P = '<span class="text-accent">$</span> ';
  const CARET = '<span class="cursor inline-block h-[1.1em] w-2 bg-accent align-text-bottom"></span>';
  const lines = pre.innerHTML.split("\n");
  pre.innerHTML = lines.map((l) => `<div class="tl off">${l}</div>`).join("");
  const els = [...pre.querySelectorAll<HTMLElement>(".tl")];
  while (true) {
    els.forEach((el) => el.classList.add("off"));
    await wait(500);
    for (const [i, el] of els.entries()) {
      const html = lines[i];
      el.classList.remove("off");
      if (html.startsWith(P) && !html.includes("<", P.length)) {
        const txt = html.slice(P.length);
        for (let k = 1; k <= txt.length; k++) { el.innerHTML = P + esc(txt.slice(0, k)) + CARET; await wait(45); }
        await wait(250);
        el.innerHTML = P + esc(txt);
      } else await wait(180);
    }
    await wait(6000);
  }
}
if (!reduce) typeTerm();

/* musik */
const au = $<HTMLAudioElement>("#audio"), pl = $("#player"), pPlay = $("#pPlay");
const seek = $<HTMLInputElement>("#pSeek"), queue = $("#pQueue"), pList = $("#pList");
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
let ti = 0;
function load(i: number, play = false) {
  ti = (i + PLAYLIST.length) % PLAYLIST.length;
  const [t, a, src] = PLAYLIST[ti];
  au.src = src;
  $("#pTitle").textContent = t;
  $("#pSub").textContent = `${a} · ${ti + 1}/${PLAYLIST.length}`;
  queue.querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-current", String(k === ti)));
  seek.value = "0"; $("#pCur").textContent = "0:00"; $("#pDur").textContent = "0:00";
  if (play) au.play().catch(() => { /* error ditampilkan lewat event error */ });
}
if (PLAYLIST.length) {
  pl.hidden = false;
  queue.innerHTML = PLAYLIST.map(([t, a], i) => `
    <li><button type="button" data-i="${i}" class="flex w-full cursor-pointer gap-2 border-b border-line/60 bg-transparent px-3 py-2 text-left text-muted hover:text-fg aria-[current=true]:text-accent"><span>${String(i + 1).padStart(2, "0")}</span><span class="min-w-0 flex-1 truncate">${esc(t)} — ${esc(a)}</span></button></li>`).join("");
  load(0);
  pPlay.addEventListener("click", () => { au.paused ? au.play().catch(() => {}) : au.pause(); });
  $("#pPrev").addEventListener("click", () => load(ti - 1, !au.paused));
  $("#pNext").addEventListener("click", () => load(ti + 1, !au.paused));
  pList.addEventListener("click", () => { queue.hidden = !queue.hidden; pList.setAttribute("aria-expanded", String(!queue.hidden)); });
  queue.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>("button[data-i]");
    if (b) load(Number(b.dataset.i), true);
  });
  const fab = $("#pFab"), body = $("#pBody");
  const showBody = (open: boolean) => {
    body.hidden = !open; fab.hidden = open;
    try { localStorage.setItem("player", open ? "open" : "hidden"); } catch { /* storage diblokir */ }
  };
  $("#pHide").addEventListener("click", () => { showBody(false); fab.focus(); });
  fab.addEventListener("click", () => { showBody(true); pPlay.focus(); });
  try { if (localStorage.getItem("player") === "hidden") showBody(false); } catch { /* storage diblokir */ }
  const setPlaying = (on: boolean) => { fab.dataset.playing = String(on); pPlay.textContent = on ? "❚❚" : "▶"; pPlay.setAttribute("aria-label", on ? "Jeda" : "Putar"); };
  au.addEventListener("play", () => setPlaying(true));
  au.addEventListener("pause", () => setPlaying(false));
  au.addEventListener("loadedmetadata", () => { $("#pDur").textContent = mmss(au.duration); });
  au.addEventListener("timeupdate", () => {
    seek.value = String(au.duration ? (au.currentTime / au.duration) * 100 : 0);
    $("#pCur").textContent = mmss(au.currentTime);
  });
  seek.addEventListener("input", () => { if (au.duration) au.currentTime = (Number(seek.value) / 100) * au.duration; });
  au.addEventListener("ended", () => load(ti + 1, true));
  au.addEventListener("error", () => { setPlaying(false); $("#pSub").textContent = "File lagu tidak ditemukan di public/music/"; });
}

/* latar jaringan + sorot kursor di kartu */
startBg(reduce);
addEventListener("pointermove", (e) => {
  const k = (e.target as HTMLElement).closest<HTMLElement>(".card");
  if (!k) return;
  const r = k.getBoundingClientRect();
  k.style.setProperty("--mx", `${e.clientX - r.left}px`);
  k.style.setProperty("--my", `${e.clientY - r.top}px`);
}, { passive: true });
