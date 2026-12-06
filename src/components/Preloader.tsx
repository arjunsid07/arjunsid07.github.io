"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useApp } from "./Providers";
import { TechIcon } from "./icons";

const STATUS = [
  "Fuelling the rocket",
  "Compiling React components",
  "Calibrating navigation",
  "Warming up the JVM",
  "Spinning up Node workers",
  "Wiring LangGraph agents",
  "Igniting engines",
  "T-minus 3… 2… 1…",
];

const ORBIT = ["react", "ts", "next", "node", "java", "langchain", "python", "js"];
const COLS = 6;

export default function Preloader() {
  const { setLoaded } = useApp();
  const root = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState(STATUS[0]);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      const progress = { v: 0 };
      const name = gsap.utils.toArray<HTMLElement>(".pl-char");

      gsap.set(".pl-col", { scaleY: 1 });
      gsap.from(name, { yPercent: 120, rotate: 8, duration: 1, ease: "expo.out", stagger: 0.045, delay: 0.15 });
      gsap.from(".pl-meta", { opacity: 0, y: 20, duration: 0.8, delay: 0.5, stagger: 0.1 });
      gsap.to(".pl-orbit", { rotate: 360, duration: 14, ease: "none", repeat: -1 });
      gsap.to(".pl-orbit-icon", { rotate: -360, duration: 14, ease: "none", repeat: -1 });

      const update = () => {
        const v = Math.round(progress.v);
        setCount(v);
        setStatus(STATUS[Math.min(STATUS.length - 1, Math.floor((v / 100) * STATUS.length))]);
        gsap.set(".pl-bar", { scaleX: progress.v / 100 });
      };

      // Stuttering, "real-feeling" progress up to 88%.
      const tl = gsap.timeline({ onUpdate: update });
      tl.to(progress, { v: 23, duration: 0.7, ease: "power2.out", onUpdate: update })
        .to(progress, { v: 41, duration: 0.5, ease: "power1.inOut", onUpdate: update }, "+=0.15")
        .to(progress, { v: 67, duration: 0.8, ease: "power3.out", onUpdate: update }, "+=0.2")
        .to(progress, { v: 88, duration: 0.6, ease: "power2.inOut", onUpdate: update }, "+=0.1");

      const pageReady = new Promise<void>((res) => {
        if (document.readyState === "complete") res();
        else window.addEventListener("load", () => res(), { once: true });
      });
      const fontsReady = document.fonts?.ready ?? Promise.resolve();
      const minTime = new Promise<void>((res) => tl.eventCallback("onComplete", () => res()));

      Promise.all([pageReady, fontsReady, minTime]).then(() => {
        const exit = gsap.timeline({ onComplete: () => setGone(true) });
        exit
          .to(progress, { v: 100, duration: 0.55, ease: "power2.out", onUpdate: update })
          .to(".pl-count", { yPercent: -110, duration: 0.7, ease: "expo.in" }, "+=0.15")
          .to(name, { yPercent: -120, duration: 0.6, ease: "expo.in", stagger: 0.025 }, "<")
          .to([".pl-meta", ".pl-orbit-wrap", ".pl-bar-wrap"], { opacity: 0, duration: 0.4 }, "<")
          .add(() => setLoaded(true), "-=0.1")
          .to(".pl-col", { scaleY: 0, transformOrigin: "top", duration: 0.9, ease: "expo.inOut", stagger: 0.07 }, "-=0.1");
      });
    },
    { scope: root },
  );

  if (gone) return null;

  const word = "ARJUN SIDANA";
  return (
    <div ref={root} className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden" aria-live="polite" aria-label="Loading portfolio">
      <div className="absolute inset-0 flex">
        {Array.from({ length: COLS }).map((_, i) => (
          <div key={i} className="pl-col h-full flex-1 bg-ink-2" style={{ borderRight: i < COLS - 1 ? "1px solid rgba(255,255,255,0.03)" : undefined }} />
        ))}
      </div>

      {/* Orbiting tech icons */}
      <div className="pl-orbit-wrap pointer-events-none absolute left-1/2 top-1/2 h-[min(80vw,620px,90svh)] w-[min(80vw,620px,90svh)] -translate-x-1/2 -translate-y-1/2" style={{ containerType: "inline-size" }}>
        <div className="absolute inset-0 rounded-full border border-white/5" />
        <div className="absolute inset-[18%] rounded-full border border-dashed border-white/5" />
        <div className="pl-orbit absolute inset-0">
          {ORBIT.map((id, i) => {
            const a = (i / ORBIT.length) * Math.PI * 2;
            return (
              <div key={id} className="absolute left-1/2 top-1/2" style={{ transform: `translate(-50%,-50%) translate(${(Math.cos(a) * 50).toFixed(2)}cqw, ${(Math.sin(a) * 50).toFixed(2)}cqw)` }}>
                <div className="pl-orbit-icon grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-ink-3/80 text-white/50">
                  <TechIcon id={id} className="h-5 w-5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center px-4 text-center">
        <p className="pl-meta mb-6 font-mono text-[11px] uppercase tracking-[0.4em] text-muted">Launch sequence · ARJUN-01</p>
        <h1 className="overflow-hidden font-display text-[13vw] font-extrabold leading-none tracking-tight sm:text-[min(9vw,16svh)] lg:text-[min(6rem,16svh)]">
          {/* Letters are grouped per word so a narrow screen wraps between
              words ("ARJUN / SIDANA"), never in the middle of one. */}
          {word.split(" ").map((w, wi) => (
            <span key={wi}>
              {wi > 0 && " "}
              <span className="inline-block whitespace-nowrap">
                {w.split("").map((c, i) => (
                  <span key={i} className="pl-char inline-block">{c}</span>
                ))}
              </span>
            </span>
          ))}
        </h1>
        <p className="pl-meta mt-6 h-5 font-mono text-xs text-cyan">
          <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-cyan align-middle" />
          {status}…
        </p>
        <div className="pl-bar-wrap mt-8 h-px w-[min(70vw,420px)] overflow-hidden bg-white/10">
          <div className="pl-bar h-full origin-left bg-gradient-to-r from-violet via-cyan to-pink" style={{ transform: "scaleX(0)" }} />
        </div>
      </div>

      <div className="absolute bottom-6 right-6 overflow-hidden sm:bottom-10 sm:right-10">
        <div className="pl-count font-display text-[22vw] font-extrabold leading-[0.8] tabular-nums text-white/90 sm:text-[min(12rem,30svh)]">
          {count}
          <span className="text-gradient">%</span>
        </div>
      </div>
      <div className="pl-meta absolute bottom-8 left-6 max-[480px]:hidden font-mono text-[11px] uppercase tracking-[0.3em] text-muted sm:left-10">
        Noida · India
      </div>
    </div>
  );
}
