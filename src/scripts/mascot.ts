import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Mood = "happy" | "wave" | "excited" | "love" | "think" | "wow";
type Stop = { x: number; y: number; mood: Mood; say?: string };

// Each section declares where Blip sits (as viewport fractions) and how it feels:
// <section data-mascot='{"x":0.86,"y":0.62,"mood":"excited","say":"..."}'>
export function initMascot(reduceMotion: boolean) {
  const el = document.getElementById("mascot");
  const btn = document.getElementById("mascot-btn");
  const text = document.getElementById("mascot-text");
  const pupils = document.getElementById("mascot-pupils");
  if (!el || !btn || !text) return;

  // Content column is max-w-6xl (1152px). Blip lives in the side gutters when they're
  // wide enough, otherwise it parks in the bottom-right corner so it never covers text.
  const gutter = () => (window.innerWidth - 1152) / 2;
  const mobile = () => gutter() < 135;
  let current: Stop | null = null;
  let talkTimer: number | undefined;
  let moodTimer: number | undefined;

  const pos = (s: Stop) => {
    const w = el.offsetWidth;
    if (mobile()) return { x: window.innerWidth - w - 14, y: window.innerHeight - w * 1.25 - 18 };
    const g = gutter();
    const cx = s.x < 0.5 ? g / 2 : window.innerWidth - g / 2;
    return {
      x: cx - w / 2,
      y: Math.min(window.innerHeight - w * 1.3, Math.max(90, s.y * window.innerHeight - w / 2)),
    };
  };

  const setMood = (m: Mood) => (el.dataset.mood = m);

  const say = (msg: string, ms = 3600) => {
    text.textContent = msg;
    el.classList.add("talking");
    window.clearTimeout(talkTimer);
    talkTimer = window.setTimeout(() => el.classList.remove("talking"), ms);
  };

  const moveTo = (s: Stop, first = false) => {
    current = s;
    const p = pos(s);
    el.classList.toggle("flip", !mobile() && s.x < 0.5);
    setMood(s.mood);
    if (reduceMotion || first) {
      gsap.set(el, { x: p.x, y: p.y });
    } else {
      const tl = gsap.timeline();
      tl.to(btn, { scaleY: 0.82, scaleX: 1.12, duration: 0.12, ease: "power2.out" })
        .to(el, { x: p.x, y: p.y, duration: 0.9, ease: "power3.inOut" }, "<0.05")
        .to(btn, { y: -26, scaleY: 1.08, scaleX: 0.94, duration: 0.45, ease: "power2.out" }, "<")
        .to(btn, { y: 0, scaleY: 1, scaleX: 1, duration: 0.55, ease: "bounce.out" }, ">-0.05");
    }
    if (s.say) say(s.say);
  };

  // Section triggers
  document.querySelectorAll<HTMLElement>("[data-mascot]").forEach((sec, i) => {
    let stop: Stop;
    try { stop = JSON.parse(sec.dataset.mascot || "{}"); } catch { return; }
    if (i === 0) moveTo(stop, true);
    ScrollTrigger.create({
      trigger: sec,
      start: "top 55%",
      end: "bottom 55%",
      onEnter: () => moveTo(stop),
      onEnterBack: () => moveTo(stop),
    });
  });

  gsap.to(el, { opacity: 1, duration: 0.6, delay: 0.8 });

  // Keep position on resize
  window.addEventListener("resize", () => {
    if (!current) return;
    const p = pos(current);
    gsap.set(el, { x: p.x, y: p.y });
  });

  // Eyes follow the cursor
  if (pupils && !reduceMotion) {
    window.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * 0.55);
      const d = Math.hypot(dx, dy) || 1;
      gsap.to(pupils, { x: (dx / d) * 4, y: (dy / d) * 4, duration: 0.3, overwrite: true });
    });
    // Idle bob + random blinks
    gsap.to(btn, { rotate: 3, duration: 1.6, yoyo: true, repeat: -1, ease: "sine.inOut" });
    const blink = () => {
      el.classList.add("blink");
      setTimeout(() => el.classList.remove("blink"), 140);
      setTimeout(blink, 2500 + Math.random() * 3500);
    };
    setTimeout(blink, 2000);
  }

  // Temporary reaction helper (hover on cards, clicks)
  const react = (m: Mood, msg?: string, ms = 1800) => {
    setMood(m);
    if (msg) say(msg, ms);
    window.clearTimeout(moodTimer);
    moodTimer = window.setTimeout(() => current && setMood(current.mood), ms);
    if (!reduceMotion) gsap.fromTo(btn, { y: 0 }, { y: -18, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out" });
  };

  const pokes: [Mood, string][] = [
    ["love", "Aww, thanks for stopping by 💚"],
    ["wow", "Whoa! That tickles!"],
    ["excited", "Psst… Saad is open to new projects!"],
    ["wave", "Need something built? Book a call 👇"],
  ];
  let pokeI = 0;
  btn.addEventListener("click", () => {
    const [m, msg] = pokes[pokeI++ % pokes.length];
    react(m, msg, 2600);
  });

  document.querySelectorAll<HTMLElement>("[data-mascot-react]").forEach((node) => {
    node.addEventListener("mouseenter", () => {
      const [m, msg] = (node.dataset.mascotReact || "excited|").split("|");
      react(m as Mood, msg || undefined);
    });
  });
}
