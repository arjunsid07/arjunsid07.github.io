"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import clsx from "clsx";

/* ── Split text into animatable characters ─────────────────── */
export function SplitChars({ text, className, charClass }: { text: string; className?: string; charClass?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((word, wi, arr) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden>
          {word.split("").map((c, ci) => (
            <span key={ci} className="char">
              {charClass ? <span className={charClass}>{c}</span> : c}
            </span>
          ))}
          {wi < arr.length - 1 && <span className="char">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

/* ── Section heading with scroll-triggered 3D char reveal ───── */
export function SectionHeading({ index, eyebrow, title, align = "left" }: { index: string; eyebrow: string; title: string; align?: "left" | "center" }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 82%" } });
      tl.from(".sh-line", { scaleX: 0, transformOrigin: align === "center" ? "center" : "left", duration: 1, ease: "expo.out" })
        .from(".sh-eyebrow", { y: 20, opacity: 0, duration: 0.6 }, "<0.1")
        .from(".sh-title .char", { yPercent: 110, rotateX: -90, opacity: 0, transformOrigin: "50% 100%", duration: 0.9, ease: "back.out(1.6)", stagger: 0.025 }, "<0.1");
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={clsx("mb-14 sm:mb-20", align === "center" && "text-center")} style={{ perspective: 800 }}>
      <div className={clsx("mb-5 flex items-center gap-4", align === "center" && "justify-center")}>
        <span className="sh-eyebrow font-mono text-xs uppercase tracking-[0.35em] text-cyan">
          Sector {index} · {eyebrow}
        </span>
        <span className="sh-line h-px w-16 bg-gradient-to-r from-cyan to-transparent sm:w-28" />
      </div>
      <h2 className="sh-title font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
        <SplitChars text={title} />
      </h2>
    </div>
  );
}

/* ── Magnetic wrapper ─────────────────────────────────────── */
export function Magnetic({ children, strength = 0.35, className }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => { xTo(0); yTo(0); };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, [strength]);
  return (
    <div ref={ref} className={clsx("inline-block", className)}>
      {children}
    </div>
  );
}

/* ── Custom cursor (dot + lagging ring with labels) ───────── */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.body.classList.add("has-cursor");
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.1 });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.1 });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3.out" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3.out" });

    const move = (e: MouseEvent) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      const t = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor], input, textarea");
      const text = t?.dataset.cursor ?? "";
      if (label.current) label.current.textContent = text;
      gsap.to(ring.current, { scale: t ? (text ? 2.6 : 1.8) : 1, backgroundColor: text ? "rgba(139,92,246,0.9)" : "rgba(255,255,255,0)", duration: 0.35 });
      gsap.to(dot.current, { scale: t ? 0 : 1, duration: 0.25 });
    };
    const down = () => gsap.to(ring.current, { scale: 0.7, duration: 0.15 });
    const up = () => gsap.to(ring.current, { scale: 1, duration: 0.3 });
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      document.body.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed left-0 top-0 z-[120] hidden [@media(pointer:fine)]:block">
      <div ref={dot} className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-white mix-blend-difference" />
      <div ref={ring} className="absolute -left-5 -top-5 grid h-10 w-10 place-items-center rounded-full border border-white/60 mix-blend-difference">
        <span ref={label} className="font-mono text-[5px] font-bold uppercase tracking-widest text-white" />
      </div>
    </div>
  );
}

/* ── Top scroll progress bar ──────────────────────────────── */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.to(ref.current, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
  });
  return <div ref={ref} className="fixed left-0 top-0 z-[95] h-[3px] w-full origin-left bg-gradient-to-r from-violet via-cyan to-pink" style={{ transform: "scaleX(0)" }} />;
}

/* ── Animated gradient blobs (ambient background) ─────────── */
export function AmbientBlobs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-40 top-[-10%] h-[60vmax] w-[60vmax] rounded-full bg-violet/20 blur-[120px]" />
      <div className="absolute -right-40 top-[30%] h-[50vmax] w-[50vmax] rounded-full bg-cyan/10 blur-[120px]" />
      <div className="absolute bottom-[-20%] left-[20%] h-[50vmax] w-[50vmax] rounded-full bg-pink/10 blur-[140px]" />
    </div>
  );
}
