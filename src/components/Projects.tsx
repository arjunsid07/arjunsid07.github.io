"use client";

import { useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { FiArrowUpRight } from "react-icons/fi";
import { projects, type Project } from "@/data/profile";
import { useApp } from "./Providers";
import { SplitChars } from "./ui";
import { ProjectMock } from "./ProjectMocks";
import sidanaImg from "@/assets/projects/sidana-suits.jpg";
import evenpayImg from "@/assets/projects/even-pay.png";
import pocketImg from "@/assets/projects/pocket-scanner.png";

const IMAGES: Record<NonNullable<Project["image"]>, StaticImageData> = {
  sidana: sidanaImg,
  evenpay: evenpayImg,
  pocket: pocketImg,
};

function Visual({ p }: { p: Project }) {
  const [a, b] = p.gradient;

  if (p.image && p.imageStyle === "browser") {
    return (
      <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
        <div className="absolute inset-x-5 bottom-0 top-8 overflow-hidden rounded-t-xl border border-white/20 bg-black shadow-2xl sm:inset-x-8">
          <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#141218] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-red-400/80" /><span className="h-2 w-2 rounded-full bg-amber-300/80" /><span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            <span className="mx-auto rounded bg-white/5 px-3 py-0.5 font-mono text-[9px] text-white/50">{p.link?.replace("https://", "")}</span>
          </div>
          <div className="relative h-[calc(100%-29px)] overflow-hidden">
            <div className="pj-art absolute inset-0">
              <Image src={IMAGES[p.image]} alt={`${p.title} website`} fill sizes="(max-width: 768px) 90vw, 620px" className="object-cover object-top" placeholder="blur" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (p.image) {
    return (
      <div className="pj-art absolute inset-0">
        <Image src={IMAGES[p.image]} alt={`${p.title} artwork`} fill sizes="(max-width: 768px) 90vw, 620px" className="object-cover" placeholder="blur" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
      <svg className="pj-art absolute inset-0 h-full w-full opacity-30 mix-blend-overlay" viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden>
        {Array.from({ length: 12 }).map((_, k) => (
          <circle key={k} cx={480} cy={40} r={20 + k * 30} fill="none" stroke="white" strokeWidth="1" />
        ))}
      </svg>
      {p.mock && <ProjectMock kind={p.mock} url={p.mockUrl ?? ""} />}
      <span className="absolute right-4 top-4 font-mono text-[9px] uppercase tracking-widest text-white/70">Illustrative</span>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Observatory: each project is a celestial object brought into
   focus in a telescope eyepiece, with its catalogue entry beside
   it. Own products are bright stars; client work (under NDA) is
   shown as illustrative views.
   ───────────────────────────────────────────────────────────── */

const isOwn = (p: Project) => Boolean(p.link);
// Round SVG coordinates: server (Node) and browser trig can differ in the last digit, which breaks hydration
const r2 = (n: number) => Math.round(n * 100) / 100;
const catId = (i: number) => `AS-${String(i + 1).padStart(3, "0")}`;
// Decorative sky coordinates for the eyepiece readout
const coords = (i: number) =>
  `RA ${String((i * 3 + 4) % 24).padStart(2, "0")}h ${String((i * 17 + 12) % 60).padStart(2, "0")}m · DEC ${i % 2 ? "−" : "+"}${String((i * 11 + 8) % 60).padStart(2, "0")}°`;

function SkyObject({ p }: { p: Project }) {
  const full = p.image && p.imageStyle === "full";
  return (
    <div
      className={`relative w-[76%] overflow-hidden rounded-xl border border-white/15 ${full ? "aspect-[1024/500]" : "aspect-[16/10]"}`}
      style={{ boxShadow: `0 0 70px ${p.gradient[1]}55, 0 0 0 1px ${p.gradient[0]}33` }}
    >
      <Visual p={p} />
    </div>
  );
}

function Reticle() {
  const ticks = Array.from({ length: 72 }, (_, k) => {
    const a = (k * 5 * Math.PI) / 180;
    const long = k % 6 === 0;
    const r1 = long ? 88 : 93;
    return { x1: r2(Math.cos(a) * r1), y1: r2(Math.sin(a) * r1), x2: r2(Math.cos(a) * 98), y2: r2(Math.sin(a) * 98), long };
  });
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="-100 -100 200 200" aria-hidden>
      <g stroke="#67e8f9" fill="none">
        <circle r="98" strokeOpacity=".5" strokeWidth=".6" />
        <circle r="66" strokeOpacity=".14" strokeWidth=".4" strokeDasharray="2 3" />
        <circle r="30" strokeOpacity=".1" strokeWidth=".4" />
        {ticks.map((t, k) => (
          <line key={k} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} strokeOpacity={t.long ? 0.6 : 0.3} strokeWidth=".5" />
        ))}
        <path d="M0 -98 V-14 M0 14 V98 M-98 0 H-14 M14 0 H98" strokeOpacity=".28" strokeWidth=".4" />
        <path d="M-8 -5 V-8 H-5 M5 -8 H8 V-5 M8 5 V8 H5 M-5 8 H-8 V5" strokeOpacity=".9" strokeWidth=".7" />
      </g>
    </svg>
  );
}

function Lens({ children, className = "", spin = false }: { children: React.ReactNode; className?: string; spin?: boolean }) {
  return (
    <div className={`relative aspect-square ${className}`}>
      {/* rotating dial around the eyepiece */}
      <svg className={`obs-dial absolute -inset-[6%] h-[112%] w-[112%] ${spin ? "animate-[spin_140s_linear_infinite]" : ""}`} viewBox="-112 -112 224 224" aria-hidden>
        <circle r="109" fill="none" stroke="#a78bfa" strokeOpacity=".25" strokeWidth=".5" />
        {Array.from({ length: 120 }, (_, k) => {
          const a = (k * 3 * Math.PI) / 180;
          const long = k % 10 === 0;
          return <line key={k} x1={r2(Math.cos(a) * (long ? 103 : 105.5))} y1={r2(Math.sin(a) * (long ? 103 : 105.5))} x2={r2(Math.cos(a) * 109)} y2={r2(Math.sin(a) * 109)} stroke="#c4b5fd" strokeOpacity={long ? 0.7 : 0.3} strokeWidth=".5" />;
        })}
        {Array.from({ length: 12 }, (_, k) => {
          const a = ((k * 30 - 90) * Math.PI) / 180;
          return (
            <text key={k} x={r2(Math.cos(a) * 98.5)} y={r2(Math.sin(a) * 98.5 + 1.4)} textAnchor="middle" fontSize="4" fill="#c4b5fd" fillOpacity=".55" fontFamily="var(--font-jetbrains)">
              {k * 30}°
            </text>
          );
        })}
      </svg>
      <div
        className="absolute inset-0 overflow-hidden rounded-full bg-[#05040a]"
        style={{ boxShadow: "0 0 0 6px rgba(7,6,11,0.95), 0 0 0 7px rgba(34,211,238,0.35), 0 0 90px rgba(34,211,238,0.18)" }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_35%_40%,rgba(139,92,246,0.22),transparent_60%),radial-gradient(ellipse_at_70%_70%,rgba(34,211,238,0.12),transparent_55%)]" />
        {children}
        <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_90px_34px_rgba(5,4,10,0.95)]" />
        <Reticle />
      </div>
    </div>
  );
}

function Entry({ p, i }: { p: Project; i: number }) {
  const own = isOwn(p);
  const [a, b] = p.gradient;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.3em]">
        <span style={{ color: b }}>{catId(i)}</span>
        <span className="text-muted">{own ? "★ Own product · live" : "✦ Client mission"}</span>
      </div>
      <h3 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">{p.title}</h3>
      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{p.tag}</p>
      <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-gradient font-display text-4xl font-bold">{p.metric}</span>
        <span className="font-mono text-[11px] uppercase tracking-widest text-muted">{p.metricLabel}</span>
      </div>
      <p className="mt-4 text-[15px] leading-relaxed text-fg/75">{p.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <span key={s} className="rounded-full px-3 py-1 font-mono text-[11px]" style={{ background: `${a}22`, color: "#e9e5f5", border: `1px solid ${a}55` }}>
            {s}
          </span>
        ))}
      </div>
      <div className="mt-6">
        {p.link ? (
          <a href={p.link} target="_blank" rel="noreferrer" data-cursor="Visit" className="group/link inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 font-mono text-[11px] uppercase tracking-widest transition-colors duration-300 hover:border-transparent hover:bg-white hover:text-ink">
            Visit {p.link.replace("https://", "").replace(/\/$/, "")} <FiArrowUpRight className="transition-transform duration-300 group-hover/link:rotate-45" />
          </a>
        ) : (
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">Illustrative view · client work under NDA</span>
        )}
      </div>
    </div>
  );
}

/** Mini constellation of all catalogued objects; click a star to slew to it. */
function SkyChart({ active, onPick }: { active: number; onPick: (i: number) => void }) {
  const pts = projects.map((_, i) => ({ x: 12 + i * (276 / (projects.length - 1)), y: 18 + ((i * 37) % 3) * 13 }));
  return (
    <div className="mt-6">
      <svg viewBox="0 0 300 60" className="w-full max-w-md overflow-visible" aria-label="Sky chart of projects">
        {pts.slice(1).map((pt, i) => (
          <line key={i} x1={pts[i].x} y1={pts[i].y} x2={pt.x} y2={pt.y} stroke={i < active ? "#22d3ee" : "#ffffff"} strokeOpacity={i < active ? 0.7 : 0.15} strokeWidth=".8" style={{ transition: "stroke .4s, stroke-opacity .4s" }} />
        ))}
        {pts.map((pt, i) => (
          <g key={i} onClick={() => onPick(i)} className="cursor-pointer" role="button" aria-label={`Show ${projects[i].title}`}>
            <circle cx={pt.x} cy={pt.y} r="10" fill="transparent" />
            <circle cx={pt.x} cy={pt.y} r={i === active ? 4.5 : isOwn(projects[i]) ? 3 : 2.2} fill={i === active ? "#22d3ee" : "#e9e5f5"} fillOpacity={i <= active ? 1 : 0.5} style={{ filter: i === active ? "drop-shadow(0 0 5px #22d3ee)" : "none", transition: "all .4s" }} />
          </g>
        ))}
      </svg>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
        Sky chart · object {active + 1} of {projects.length}
      </p>
    </div>
  );
}

export default function Projects() {
  const root = useRef<HTMLElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [active, setActive] = useState(0);
  const [locked, setLocked] = useState(true);
  const { scrollTo } = useApp();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const objs = gsap.utils.toArray<HTMLElement>(".obs-stage .obs-obj");
        const entries = gsap.utils.toArray<HTMLElement>(".obs-stage .obs-entry");
        gsap.set(objs.slice(1), { autoAlpha: 0, xPercent: 45, scale: 0.8, filter: "blur(16px)" });
        gsap.set(entries.slice(1), { autoAlpha: 0, y: 30 });
        gsap.set(".obs-sky", { x: 240, y: 0 });

        const starts: number[] = [];
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: ".obs-stage", start: "top top", end: () => `+=${window.innerHeight * 0.38 * tl.duration()}`, pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true },
        });
        tl.addLabel("p0", 0);
        let t = 0.5;
        for (let i = 1; i < objs.length; i++) {
          starts.push(t);
          // Slew: the current object drifts out of frame and blurs, the sky pans, the next one comes into focus
          tl.to(objs[i - 1], { autoAlpha: 0, xPercent: -45, scale: 0.8, filter: "blur(16px)", duration: 0.55, ease: "power2.in" }, t)
            .to(entries[i - 1], { autoAlpha: 0, y: -30, duration: 0.3, ease: "power1.in" }, t)
            .to(".obs-sky", { x: 240 - i * 70, y: (i % 2 ? -1 : 1) * 50, duration: 0.95, ease: "power1.inOut" }, t)
            .to(objs[i], { autoAlpha: 1, xPercent: 0, scale: 1, filter: "blur(0px)", duration: 0.55, ease: "power2.out" }, t + 0.4)
            .to(entries[i], { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" }, t + 0.55);
          t += 0.95;
          tl.addLabel(`p${i}`, t);
          t += 0.5;
        }
        tl.to({}, { duration: 0.3 }, t);
        tl.fromTo(".obs-stage .obs-dial", { rotation: 0 }, { rotation: -150, duration: tl.duration(), transformOrigin: "50% 50%" }, 0);

        let lastA = 0;
        let lastL = true;
        tl.eventCallback("onUpdate", () => {
          const time = tl.time();
          let a = 0;
          starts.forEach((s, k) => { if (time >= s + 0.47) a = k + 1; });
          const l = !starts.some((s) => time > s + 0.02 && time < s + 0.93);
          if (a !== lastA) { lastA = a; setActive(a); }
          if (l !== lastL) { lastL = l; setLocked(l); }
        });
        tlRef.current = tl;
        return () => { tlRef.current = null; };
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.utils.toArray<HTMLElement>(".obm-item").forEach((item) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: item, start: "top 80%" } });
          tl.from(item.querySelector(".obm-obj"), { autoAlpha: 0, scale: 0.75, filter: "blur(16px)", duration: 1.2, ease: "expo.out" })
            .from(item.querySelector(".obm-entry"), { y: 40, autoAlpha: 0, duration: 0.8, ease: "power3.out" }, 0.25);
        });
      });

      gsap.from(".pj-title .char", { yPercent: 110, opacity: 0, stagger: 0.03, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 70%" } });
    },
    { scope: root },
  );

  const pick = (i: number) => {
    const st = tlRef.current?.scrollTrigger;
    if (st) scrollTo(st.labelToScroll(`p${i}`));
  };

  const heading = (
    <>
      <span className="font-mono text-xs uppercase tracking-[0.35em] text-cyan">Sector 04 · Observatory</span>
      <h2 className="pj-title mt-4 font-display text-5xl font-extrabold leading-[0.95] tracking-tight xl:text-6xl">
        <SplitChars text="Worlds I've " />
        <SplitChars text="built." charClass="text-gradient" />
      </h2>
    </>
  );

  return (
    <section ref={root} id="work" className="relative">
      {/* Desktop: pinned telescope */}
      <div className="obs-stage relative hidden h-[100svh] overflow-hidden lg:block">
        <div className="mx-auto grid h-full max-w-7xl grid-cols-[1.05fr_1fr] items-center gap-14 px-8">
          <div className="flex flex-col items-center">
            <Lens className="w-[min(64vh,38vw)]">
              <div className="obs-sky sky-dust absolute -inset-[60%]" />
              {projects.map((p) => (
                <div key={p.title} className="obs-obj absolute inset-0 flex items-center justify-center">
                  <SkyObject p={p} />
                </div>
              ))}
            </Lens>
            <div className="mt-10 flex w-[min(64vh,38vw)] items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em]">
              <span className="text-muted">{coords(active)}</span>
              <span className={locked ? "text-emerald-300" : "text-amber"}>{locked ? "● Target locked" : "◌ Slewing…"}</span>
            </div>
          </div>
          <div>
            {heading}
            <div className="glass mt-8 grid rounded-3xl p-7">
              {projects.map((p, i) => (
                <div key={p.title} className="obs-entry [grid-area:1/1]">
                  <Entry p={p} i={i} />
                </div>
              ))}
            </div>
            <SkyChart active={active} onPick={pick} />
          </div>
        </div>
      </div>

      {/* Mobile / tablet: one eyepiece per object */}
      <div className="px-5 py-28 sm:px-8 lg:hidden">
        <div className="mb-14">{heading}</div>
        <div className="space-y-24">
          {projects.map((p, i) => (
            <div key={p.title} className="obm-item">
              <Lens className="mx-auto w-[min(86%,440px,74svh)]" spin>
                <div className="sky-dust absolute -inset-[20%]" />
                <div className="obm-obj absolute inset-0 flex items-center justify-center">
                  <SkyObject p={p} />
                </div>
              </Lens>
              <p className="mt-8 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-muted">{coords(i)}</p>
              <div className="obm-entry glass mt-6 rounded-3xl p-6">
                <Entry p={p} i={i} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
