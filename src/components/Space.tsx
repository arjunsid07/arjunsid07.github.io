"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";
import { useApp } from "./Providers";
import { Rocket } from "./About";

/* ─────────────────────────────────────────────────────────────
   Site-wide star field: 3 parallax depths, twinkling, and an
   occasional shooting star. One cheap 2D canvas, fixed behind
   everything.
   ───────────────────────────────────────────────────────────── */
export function SpaceBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const palette = ["#ffffff", "#c4b5fd", "#a5f3fc", "#fbcfe8", "#e0e7ff"];

    type Star = { x: number; y: number; z: number; r: number; tw: number; c: string };
    type Shooter = { x: number; y: number; vx: number; vy: number; life: number };
    type Sparkle = { x: number; y: number; size: number; period: number; offset: number; c: string; depth: number };
    let w = 0, h = 0, stars: Star[] = [], shooters: Shooter[] = [], sparkles: Sparkle[] = [], raf = 0;
    let nextShot = performance.now() + 2500;

    const resize = () => {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / 2600);
      stars = Array.from({ length: n }, () => {
        const z = Math.random();
        return { x: Math.random() * w, y: Math.random() * h, z, r: 0.35 + z * 1.35, tw: Math.random() * Math.PI * 2, c: palette[(Math.random() * palette.length) | 0] };
      });
      // Glittering four-point sparkles that flare and fade
      sparkles = Array.from({ length: Math.round((w * h) / 22000) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: 5 + Math.random() * 9,
        period: 1600 + Math.random() * 3400,
        offset: Math.random() * 10000,
        c: palette[(Math.random() * palette.length) | 0],
        depth: 0.08 + Math.random() * 0.2,
      }));
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const sy = window.scrollY;
      for (const s of stars) {
        const depth = 0.04 + s.z * 0.3; // nearer stars drift faster
        let y = (s.y - sy * depth) % h;
        if (y < 0) y += h;
        ctx.globalAlpha = (0.35 + 0.65 * s.z) * (reduce ? 1 : 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * (0.0012 + s.z * 0.0026) + s.tw)));
        ctx.fillStyle = s.c;
        ctx.beginPath();
        ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // sparkles: sharp flare peak, mostly invisible
      for (const sp of sparkles) {
        const phase = ((t + sp.offset) % sp.period) / sp.period;
        const k = reduce ? 0.5 : Math.pow(Math.max(0, Math.sin(phase * Math.PI)), 6);
        if (k < 0.02) continue;
        let y = (sp.y - sy * sp.depth) % h;
        if (y < 0) y += h;
        const r = sp.size * (0.4 + 0.6 * k);
        ctx.globalAlpha = k;
        const glow = ctx.createRadialGradient(sp.x, y, 0, sp.x, y, r * 0.9);
        glow.addColorStop(0, sp.c);
        glow.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sp.x, y, r * 0.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); // four-point star
        ctx.moveTo(sp.x, y - r);
        ctx.quadraticCurveTo(sp.x, y, sp.x + r, y);
        ctx.quadraticCurveTo(sp.x, y, sp.x, y + r);
        ctx.quadraticCurveTo(sp.x, y, sp.x - r, y);
        ctx.quadraticCurveTo(sp.x, y, sp.x, y - r);
        ctx.fill();
      }

      if (!reduce) {
        if (t > nextShot && !document.hidden) {
          shooters.push({ x: w * (0.3 + Math.random() * 0.7), y: Math.random() * h * 0.45, vx: -(7 + Math.random() * 5), vy: 2.5 + Math.random() * 2.5, life: 0 });
          nextShot = t + 3500 + Math.random() * 6000;
        }
        shooters = shooters.filter((s) => s.life < 70);
        for (const s of shooters) {
          s.x += s.vx; s.y += s.vy; s.life++;
          const tail = 16;
          const g = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * tail, s.y - s.vy * tail);
          g.addColorStop(0, "rgba(255,255,255,0.95)");
          g.addColorStop(0.3, "rgba(165,243,252,0.5)");
          g.addColorStop(1, "rgba(139,92,246,0)");
          ctx.globalAlpha = Math.min(1, (70 - s.life) / 25);
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * tail, s.y - s.vy * tail);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-20" />;
}

/* ─────────────────────────────────────────────────────────────
   Cruise rocket: after lifting off from the crew planet, ARJUN-01
   re-enters from the top and weaves across the screen as you scroll
   through the mission log, worlds and honours, then touches down on
   the planet horizon in the footer exactly as the page ends.
   ───────────────────────────────────────────────────────────── */

// Waypoints as viewport fractions [x, y]. Starts above the screen.
const ROUTE: [number, number][] = [
  [0.86, -0.3], [0.84, 0.2], [0.58, 0.5], [0.18, 0.44], [0.1, 0.18], [0.38, 0.1],
  [0.86, 0.3], [0.9, 0.68], [0.62, 0.84], [0.16, 0.74], [0.08, 0.42], [0.32, 0.2],
  [0.7, 0.16], [0.9, 0.4], [0.62, 0.36],
];
const CRUISE = 10;
const LAND = 2.4;

export function CruiseRocket() {
  const { loaded } = useApp();
  const wrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = wrap.current;
      if (!loaded || !el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(el, { autoAlpha: 0 });
        return;
      }
      gsap.registerPlugin(MotionPathPlugin);
      gsap.set([".cl-flame", ".cl-flame-inner", ".cl-legs"], { transformOrigin: "50% 0%" });
      gsap.to(".cl-flame-inner", { scaleX: 0.8, scaleY: 0.92, duration: 0.07, repeat: -1, yoyo: true, ease: "none" });
      gsap.to(".cl-beacon", { opacity: 0.25, duration: 0.7, repeat: -1, yoyo: true, ease: "sine.inOut" });

      // build() also runs from refresh events (outside the gsap context), so scope selectors explicitly
      const q = gsap.utils.selector(el);
      let tl: gsap.core.Timeline | null = null;
      let a = 0, ls = 1, max = 1;
      const proxy = { t: 0 };

      // Scroll → timeline time: cruise until the last ~viewport, then land at the very bottom
      const targetTime = () => {
        const s = window.scrollY;
        if (s <= a) return 0;
        if (s < ls) return (CRUISE * (s - a)) / (ls - a);
        return CRUISE + LAND * Math.min(1, (s - ls) / Math.max(1, max - ls));
      };

      const build = () => {
        tl?.kill();
        const W = window.innerWidth;
        const H = window.innerHeight;
        const start = document.getElementById("about-details");
        const pad = document.querySelector("[data-landing-pad]");
        const body = el.querySelector<HTMLElement>(".cr-body");
        if (!start || !pad || !body) return;
        max = ScrollTrigger.maxScroll(window);
        a = start.getBoundingClientRect().top + window.scrollY - H * 0.8;
        ls = Math.max(a + H, max - H * 1.1);
        const pr = pad.getBoundingClientRect();
        const padX = pr.left + pr.width / 2;
        const padY = pr.top + window.scrollY - max; // where the pad sits once scrolled to the end
        const rh = body.offsetHeight;
        const path = ROUTE.map(([x, y]) => ({ x: x * W, y: y * H }));

        gsap.set(el, { x: path[0].x, y: path[0].y, rotation: 180, autoAlpha: 1 });
        gsap.set(q(".cl-legs"), { scaleY: 0 });
        gsap.set(q(".cr-dust"), { opacity: 0, scale: 0.4 });
        tl = gsap
          .timeline({ paused: true, defaults: { ease: "none" } })
          .to(el, { motionPath: { path, curviness: 1.25, autoRotate: 90 }, duration: CRUISE }, 0)
          .addLabel("land", CRUISE)
          .to(el, { rotation: "0_short", duration: LAND * 0.45, ease: "power2.inOut" }, "land")
          .to(el, { x: padX, duration: LAND * 0.6, ease: "power2.inOut" }, "land")
          .to(el, { y: padY - rh * 0.47, duration: LAND, ease: "power2.out" }, "land")
          .fromTo(q(".cl-flame"), { scaleY: 1.2, opacity: 1 }, { scaleY: 0.45, duration: LAND * 0.85, immediateRender: false }, "land")
          .to(q(".cl-legs"), { scaleY: 1, duration: LAND * 0.25 }, `land+=${LAND * 0.55}`)
          .to(q(".cl-flame"), { scaleY: 0, opacity: 0, duration: LAND * 0.1 }, `land+=${LAND * 0.88}`)
          .to(q(".cr-dust"), { opacity: 0.7, scale: 1, duration: LAND * 0.12 }, `land+=${LAND * 0.86}`);
        proxy.t = targetTime();
        tl.time(proxy.t);
      };

      const drive = () =>
        gsap.to(proxy, { t: targetTime(), duration: 0.7, ease: "power3.out", overwrite: true, onUpdate: () => { tl?.time(proxy.t); } });

      build();
      const trig = ScrollTrigger.create({ start: 0, end: "max", onUpdate: drive });
      ScrollTrigger.addEventListener("refresh", build);
      return () => {
        ScrollTrigger.removeEventListener("refresh", build);
        trig.kill();
        tl?.kill();
      };
    },
    { scope: wrap, dependencies: [loaded] },
  );

  return (
    <div ref={wrap} aria-hidden className="pointer-events-none invisible fixed left-0 top-0 z-[45] h-0 w-0">
      <div className="cr-body absolute left-0 top-0 w-[clamp(28px,2.6vw,44px)] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_14px_rgba(34,211,238,0.45)]">
        <Rocket p="cr" />
        <span className="cr-dust absolute left-1/2 top-full h-4 w-[260%] -translate-x-1/2 -translate-y-2 rounded-[50%] bg-cyan/40 blur-md" />
      </div>
    </div>
  );
}
