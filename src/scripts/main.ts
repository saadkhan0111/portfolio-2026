import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { initMascot } from "./mascot";

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Smooth scrolling
let lenis: Lenis | null = null;
if (!reduceMotion) {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

// Anchor links go through Lenis
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href")!;
    const target = id === "#" ? document.body : document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    document.getElementById("mobile-menu")?.classList.add("hidden");
    if (lenis) lenis.scrollTo(target as HTMLElement, { offset: -80 });
    else (target as HTMLElement).scrollIntoView();
  });
});

// Reveal on scroll
if (!reduceMotion) {
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 88%",
    once: true,
    onEnter: (els) =>
      gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 }),
  });

  // Hero intro
  gsap.from("[data-hero] > *", { opacity: 0, y: 30, duration: 1, ease: "power3.out", stagger: 0.1, delay: 0.1 });
  gsap.from("[data-hero-photo]", { opacity: 0, scale: 0.9, rotate: -4, duration: 1.2, ease: "back.out(1.4)", delay: 0.25 });
  gsap.from("[data-chip]", { opacity: 0, scale: 0.6, duration: 0.8, ease: "back.out(2)", stagger: 0.12, delay: 0.7 });

  // Subtle parallax on hero chips
  window.addEventListener("pointermove", (e) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    document.querySelectorAll<HTMLElement>("[data-depth]").forEach((n) => {
      const d = Number(n.dataset.depth || 10);
      gsap.to(n, { x: x * d, y: y * d, duration: 0.8, ease: "power2.out" });
    });
  });

  // Project mockups tilt slightly on hover
  document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(card, { rotateY: x * 6, rotateX: -y * 6, transformPerspective: 900, duration: 0.5 });
    });
    card.addEventListener("pointerleave", () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6 }));
  });
}


// Count-up stats
document.querySelectorAll<HTMLElement>("[data-count]").forEach((n) => {
  const end = Number(n.dataset.count);
  const dec = Number(n.dataset.decimals || 0);
  const obj = { v: reduceMotion ? end : 0 };
  const render = () => (n.textContent = obj.v.toFixed(dec));
  render();
  if (reduceMotion) return;
  ScrollTrigger.create({
    trigger: n,
    start: "top 90%",
    once: true,
    onEnter: () => gsap.to(obj, { v: end, duration: 1.8, ease: "power2.out", onUpdate: render }),
  });
});

// Nav background on scroll
const nav = document.getElementById("nav");
const onScroll = () => nav?.classList.toggle("nav-scrolled", window.scrollY > 30);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu
document.getElementById("menu-btn")?.addEventListener("click", () => {
  document.getElementById("mobile-menu")?.classList.toggle("hidden");
});

// FAQ accordion
document.querySelectorAll<HTMLButtonElement>("[data-faq]").forEach((b) => {
  b.addEventListener("click", () => {
    const panel = b.nextElementSibling as HTMLElement;
    const open = b.getAttribute("aria-expanded") === "true";
    b.setAttribute("aria-expanded", String(!open));
    if (reduceMotion) { panel.style.height = open ? "0px" : "auto"; return; }
    gsap.to(panel, { height: open ? 0 : "auto", duration: 0.45, ease: "power2.inOut" });
  });
});

// Copy email
document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((b) => {
  b.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy!);
      const label = b.querySelector("[data-copy-label]");
      if (label) { const t = label.textContent; label.textContent = "Copied!"; setTimeout(() => (label.textContent = t), 1600); }
    } catch {}
  });
});

// Contact form → opens the visitor's email app with the message filled in
document.getElementById("contact-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target as HTMLFormElement;
  const d = new FormData(f);
  const status = f.querySelector<HTMLElement>("[data-form-status]");
  const btn = f.querySelector<HTMLButtonElement>("button[type=submit]");
  const mailto = () => {
    const subject = encodeURIComponent(`Project enquiry from ${d.get("name")}`);
    const body = encodeURIComponent(`${d.get("message")}

— ${d.get("name")} (${d.get("email")})`);
    window.location.href = `mailto:${f.dataset.to}?subject=${subject}&body=${body}`;
  };
  if (!f.dataset.endpoint) return mailto();
  if (btn) btn.disabled = true;
  if (status) status.textContent = "Sending…";
  try {
    const res = await fetch(f.dataset.endpoint, { method: "POST", body: d, headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(String(res.status));
    f.reset();
    if (status) status.textContent = "Thanks! Your message is on its way — I'll reply within a day.";
  } catch {
    if (status) status.textContent = "Couldn't send right now — opening your email app instead.";
    mailto();
  } finally {
    if (btn) btn.disabled = false;
  }
});

// Screenshot lightbox
const lightbox = document.getElementById("lightbox") as HTMLDialogElement | null;
if (lightbox) {
  const img = document.getElementById("lightbox-img") as HTMLImageElement;
  const cap = document.getElementById("lightbox-cap") as HTMLElement;
  document.querySelectorAll<HTMLElement>("[data-zoom]").forEach((el) =>
    el.addEventListener("click", () => {
      img.src = el.dataset.zoom!;
      img.alt = el.dataset.zoomAlt ?? "";
      cap.textContent = el.dataset.zoomAlt ?? "";
      lightbox.showModal();
      lenis?.stop();
    }),
  );
  const close = () => lightbox.close();
  document.getElementById("lightbox-close")?.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });
  lightbox.addEventListener("close", () => lenis?.start());
}

initMascot(reduceMotion);
