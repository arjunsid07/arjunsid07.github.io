"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FiMapPin } from "react-icons/fi";
import { experience, type Engagement, type Job } from "@/data/profile";
import { useApp } from "./Providers";
import { SectionHeading } from "./ui";

/* ─────────────────────────────────────────────────────────────
   The journey as star systems: each company is a star and its
   client projects are planets orbiting it. Planet size follows
   how long I was on the project; the planet you're reading about
   lights up. Oldest system first, like a voyage.
   ───────────────────────────────────────────────────────────── */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function parsePeriod(period?: string) {
  if (!period) return null;
  const [from, to] = period.split(" — ");
  const toDate = (s: string) => {
    if (/present/i.test(s)) return new Date();
    const [m, y] = s.trim().split(" ");
    return new Date(Number(y), Math.max(0, MONTHS.indexOf(m)), 1);
  };
  const a = toDate(from);
  const b = toDate(to ?? from);
  return { start: a.getTime(), months: Math.max(1, (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth()) };
}

// Latest first; an engagement without dates is treated as the newest
function latestFirst(job: Job) {
  return [...job.engagements].sort((a, b) => (parsePeriod(b.period)?.start ?? Infinity) - (parsePeriod(a.period)?.start ?? Infinity));
}

const PLANET_COLORS = ["#F472B6", "#34D399", "#60A5FA", "#FBBF24", "#F87171"];
const TILT = (-14 * Math.PI) / 180;

function StarSystem({ job, items, active, onSelect, hue }: { job: Job; items: Engagement[]; active: number; onSelect: (k: number) => void; hue: number }) {
  const box = useRef<HTMLDivElement>(null);
  const planets = useRef<(HTMLButtonElement | null)[]>([]);
  const radii = useMemo(() => (items.length <= 2 ? [0.5, 0.82] : [0.42, 0.64, 0.86]), [items.length]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let size = el.offsetWidth;
    const ro = new ResizeObserver(() => { size = el.offsetWidth; });
    ro.observe(el);
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    const angles = items.map((_, k) => 0.9 + k * 2.4);

    const place = (dt: number) => {
      if (!visible && dt > 0) return;
      items.forEach((_, k) => {
        const p = planets.current[k];
        if (!p) return;
        angles[k] += reduce ? 0 : dt * (0.32 / (1 + k * 0.7));
        const rx = (radii[k % radii.length] * size) / 2;
        const ry = rx * 0.36;
        const x0 = Math.cos(angles[k]) * rx;
        const y0 = Math.sin(angles[k]) * ry;
        const x = x0 * Math.cos(TILT) - y0 * Math.sin(TILT);
        const y = x0 * Math.sin(TILT) + y0 * Math.cos(TILT);
        const depth = (Math.sin(angles[k]) + 1) / 2; // 0 behind the star, 1 in front
        p.style.transform = `translate(${x}px, ${y}px) scale(${0.72 + depth * 0.28})`;
        p.style.zIndex = depth > 0.5 ? "30" : "10";
      });
    };
    place(0);
    const tick = (_t: number, deltaMs: number) => place(deltaMs / 1000);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
      io.disconnect();
    };
  }, [items, radii]);

  return (
    <div className="w-full">
      <div className="mb-2 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted sm:tracking-[0.35em]"><span className="whitespace-nowrap">{job.period}</span><span className="hidden sm:inline"> · </span><br className="sm:hidden" /><span className="whitespace-nowrap">{job.location}</span></p>
        <p className="mt-1 font-display text-3xl font-extrabold sm:text-4xl" style={{ color: job.accent, textShadow: `0 0 30px ${job.accent}66` }}>{job.company}</p>
      </div>
      <div ref={box} className="relative mx-auto aspect-[16/10] w-full max-w-[600px]" style={{ containerType: "inline-size" }}>
        {/* orbits */}
        <svg className="absolute inset-0 h-full w-full" viewBox="-100 -62.5 200 125" aria-hidden>
          {items.map((_, k) => {
            const rx = radii[k % radii.length] * 100;
            return (
              <ellipse
                key={k}
                rx={rx}
                ry={rx * 0.36}
                fill="none"
                stroke={k === active ? PLANET_COLORS[(k + hue) % PLANET_COLORS.length] : "#ffffff"}
                strokeOpacity={k === active ? 0.6 : 0.14}
                strokeWidth={k === active ? 0.6 : 0.4}
                strokeDasharray={k === active ? "none" : "1.5 2.5"}
                transform="rotate(-14)"
                style={{ transition: "stroke-opacity .5s, stroke .5s" }}
              />
            );
          })}
        </svg>

        {/* star */}
        <div className="absolute left-1/2 top-1/2 z-20 aspect-square w-[17%] -translate-x-1/2 -translate-y-1/2">
          <div className="xp-corona absolute -inset-[70%] rounded-full opacity-60 blur-2xl" style={{ background: `radial-gradient(circle, ${job.accent}aa, transparent 65%)` }} />
          <div
            className="xp-rays absolute -inset-[45%] rounded-full opacity-40"
            style={{ background: `repeating-conic-gradient(from 0deg, ${job.accent}55 0deg 2deg, transparent 2deg 15deg)`, maskImage: "radial-gradient(circle, black 30%, transparent 70%)", WebkitMaskImage: "radial-gradient(circle, black 30%, transparent 70%)" }}
          />
          <div className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle at 40% 38%, #ffffff, ${job.accent} 45%, ${job.accent}55 75%, transparent 76%)`, boxShadow: `0 0 60px 10px ${job.accent}88` }} />
        </div>

        {/* planets: positioned every frame */}
        {items.map((e, k) => {
          const color = PLANET_COLORS[(k + hue) % PLANET_COLORS.length];
          const months = parsePeriod(e.period)?.months ?? 12;
          const d = Math.min(15, 7 + months / 6); // % of the system's width
          const on = k === active;
          return (
            <button
              key={e.client}
              ref={(n) => { planets.current[k] = n; }}
              onClick={() => onSelect(k)}
              data-cursor="Scan"
              aria-label={`Show ${e.client}`}
              suppressHydrationWarning
              className="absolute left-1/2 top-1/2 -ml-[0.5px] -mt-[0.5px] h-px w-px"
            >
              <span
                className="absolute left-0 top-0 block -translate-x-1/2 -translate-y-1/2 rounded-full transition-[box-shadow,filter] duration-500"
                style={{
                  width: `${d}cqw`,
                  height: `${d}cqw`,
                  background: `radial-gradient(circle at 32% 30%, #ffffffcc, ${color} 32%, ${color}66 62%, #0b0a14 78%)`,
                  boxShadow: on ? `0 0 0 2px #07060b, 0 0 0 3px ${color}, 0 0 34px 6px ${color}aa` : `0 0 18px ${color}55`,
                  filter: on ? "none" : "saturate(.75) brightness(.85)",
                }}
              >
                <span className="absolute inset-0 rounded-full opacity-30" style={{ background: "repeating-linear-gradient(-20deg, transparent 0 5px, #00000066 5px 8px)" }} />
              </span>
              <span
                className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] backdrop-blur transition-all duration-500"
                style={{
                  transform: `translate(-50%, calc(${d / 2}cqw + 10px))`,
                  borderColor: on ? `${color}88` : "rgba(255,255,255,0.12)",
                  background: on ? `${color}22` : "rgba(7,6,11,0.6)",
                  color: on ? "#fff" : "rgba(255,255,255,0.6)",
                }}
              >
                {e.client}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Dossier({ e, k, job, color, total }: { e: Engagement; k: number; job: Job; color: string; total: number }) {
  return (
    <article className="xp-dossier glass relative overflow-hidden rounded-3xl p-6 sm:p-8" style={{ boxShadow: `inset 0 1px 0 ${color}33` }}>
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-25 blur-3xl" style={{ background: color }} />
      <div className="relative">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em]" style={{ color }}>
          Planet {k + 1} of {total} · {job.company}
        </p>
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-display text-3xl font-bold sm:text-4xl">{e.client}</h3>
          {e.period && <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{e.period}</span>}
        </div>
        {e.title && <p className="mt-1 text-base text-fg/75">{e.title}</p>}
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted"><FiMapPin className="h-3.5 w-3.5" /> {job.location}</p>

        {e.points.length > 0 ? (
          <ul className="mt-6 space-y-3">
            {e.points.map((p) => (
              <li key={p} className="xp-point flex gap-3 text-[15px] leading-relaxed text-fg/80">
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rotate-45" style={{ background: color }} />
                {p}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.25em] text-muted">Mission details coming soon</p>
        )}

        {e.stack.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {e.stack.map((t) => (
              <span key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-fg/80">{t}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function System({ job, index }: { job: Job; index: number }) {
  const root = useRef<HTMLDivElement>(null);
  const items = useMemo(() => latestFirst(job), [job]);
  const [active, setActive] = useState(0);
  const { scrollTo } = useApp();

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".xp-step").forEach((step, k) => {
        ScrollTrigger.create({ trigger: step, start: "top 62%", end: "bottom 38%", onToggle: (self) => { if (self.isActive) setActive(k); } });
        gsap.from(step.querySelector(".xp-dossier"), { y: 70, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: step, start: "top 85%" } });
        gsap.from(step.querySelectorAll(".xp-point"), { x: -16, opacity: 0, stagger: 0.06, duration: 0.5, ease: "power2.out", scrollTrigger: { trigger: step, start: "top 75%" } });
      });
      gsap.from(".xp-system", { scale: 0.6, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
    },
    { scope: root },
  );

  const select = (k: number) => {
    const step = root.current?.querySelectorAll<HTMLElement>(".xp-step")[k];
    if (step) scrollTo(step.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.25);
  };

  return (
    <div ref={root} className="relative grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
      <div className="xp-system lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:items-center">
        <div className="w-full">
          <p className="mb-3 text-center font-mono text-[10px] uppercase tracking-[0.4em] text-cyan/80">System {String(index + 1).padStart(2, "0")}</p>
          <StarSystem job={job} items={items} active={active} onSelect={select} hue={index * 2} />
        </div>
      </div>
      <div className="space-y-10 lg:space-y-0 lg:py-[22vh]">
        {items.map((e, k) => (
          <div key={e.client} className="xp-step lg:flex lg:min-h-[78svh] lg:items-center">
            <Dossier e={e} k={k} job={job} color={PLANET_COLORS[(k + index * 2) % PLANET_COLORS.length]} total={items.length} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Streaks of light between two systems, with the year of the jump. */
function Hyperspace({ year }: { year: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.fromTo(".hs-streak", { scaleX: 0.05, opacity: 0 }, {
        scaleX: 1, opacity: 1, stagger: { each: 0.02, from: "random" }, ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top 90%", end: "bottom 30%", scrub: true },
      });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className="relative my-16 h-48 overflow-hidden lg:my-0" aria-hidden>
      {Array.from({ length: 26 }).map((_, i) => (
        <span
          key={i}
          className="hs-streak absolute h-px origin-center rounded-full"
          style={{
            top: `${(i * 37) % 100}%`,
            left: `${(i * 53) % 60}%`,
            width: `${25 + ((i * 29) % 40)}%`,
            background: `linear-gradient(90deg, transparent, ${i % 3 ? "#a5f3fc" : "#c4b5fd"}, transparent)`,
          }}
        />
      ))}
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="rounded-full border border-white/10 bg-ink/70 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.35em] text-cyan backdrop-blur">
          Hyperspace jump · {year}
        </p>
      </div>
    </div>
  );
}

export default function Experience() {
  const systems = experience; // latest first, as in profile.ts
  return (
    <section id="experience" className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-40">
      <SectionHeading index="03" eyebrow="Mission log" title="The journey so far" />
      <p className="-mt-6 mb-10 max-w-xl text-muted lg:mb-0">
        Two star systems so far. Each company is a star and the client projects are the planets I&apos;ve worked on in its orbit.
      </p>
      {systems.map((job, i) => (
        <div key={job.company}>
          {/* the jump happened when the newer system (above) began */}
          {i > 0 && <Hyperspace year={systems[i - 1].period.split(" — ")[0]} />}
          <System job={job} index={i} />
        </div>
      ))}
    </section>
  );
}
