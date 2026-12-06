"use client";

import { useMemo, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { FiBookOpen, FiMapPin } from "react-icons/fi";
import photo from "@/assets/arjun.jpg";
import { education, profile } from "@/data/profile";
import { SplitChars } from "./ui";

/* ───────────────────────── Neon artwork ───────────────────────── */

/** Neon rocket. `p` prefixes the SVG ids so several rockets can share a page. */
export function Rocket({ p = "cl" }: { p?: string }) {
  return (
    <svg viewBox="-24 -10 148 450" className="h-auto w-full overflow-visible" aria-hidden>
      <defs>
        <filter id={`${p}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id={`${p}-hull`} x1="0" x2="1">
          <stop offset="0" stopColor="#0f172a" /><stop offset=".5" stopColor="#1e293b" /><stop offset="1" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id={`${p}-flame-g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ecfeff" /><stop offset=".35" stopColor="#22d3ee" /><stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="cl-flame">
        <path className="cl-flame-inner" d="M30 408 Q50 560 70 408 Z" fill={`url(#${p}-flame-g)`} filter={`url(#${p}-glow)`} />
      </g>
      <g className="cl-legs" stroke="#22d3ee" strokeWidth="2.5" filter={`url(#${p}-glow)`}>
        <path d="M22 395 L0 434 M78 395 L100 434 M-8 434 L10 434 M90 434 L108 434" />
      </g>
      <path d="M14 330 L-16 402 L14 392 Z M86 330 L116 402 L86 392 Z" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" filter={`url(#${p}-glow)`} />
      <path d="M50 0 C78 40 86 110 86 190 L86 395 L14 395 L14 190 C14 110 22 40 50 0 Z" fill={`url(#${p}-hull)`} stroke="#22d3ee" strokeWidth="2" filter={`url(#${p}-glow)`} />
      <path d="M20 70 L80 70 M14 300 L86 300" stroke="#22d3ee" strokeWidth="1" opacity=".5" />
      <rect className="cl-beacon" x="34" y="110" width="32" height="10" rx="5" fill="#22d3ee" filter={`url(#${p}-glow)`} />
      <text x="50" y="200" textAnchor="middle" fontFamily="var(--font-jetbrains)" fontSize="11" fill="#67e8f9" letterSpacing="3" transform="rotate(-90 50 200)">ARJUN-01</text>
      <rect x="14" y="252" width="30" height="42" fill="#020617" stroke="#22d3ee" strokeWidth="1" />
      <rect className="cl-hatch-door" x="14" y="252" width="30" height="42" fill="#1e293b" stroke="#22d3ee" strokeWidth="1.5" />
      <path d="M30 395 L70 395 L62 410 L38 410 Z" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.5" />
    </svg>
  );
}

function Astronaut() {
  return (
    <svg viewBox="-4 -10 168 304" className="h-auto w-full overflow-visible" aria-hidden>
      <defs>
        <filter id="as-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="as-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#67e8f9" /><stop offset=".45" stopColor="#1e3a8a" /><stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
        <clipPath id="as-visor"><path d="M-46 -6 C-46 -40 46 -40 46 -6 C46 26 26 40 0 40 C-26 40 -46 26 -46 -6 Z" /></clipPath>
        <pattern id="as-scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1.4" fill="#22d3ee" opacity=".18" /></pattern>
        <filter id="as-duo"><feColorMatrix type="matrix" values=".3 .55 .2 0 0  .35 .7 .3 0 .04  .45 .8 .35 0 .1  0 0 0 1 0" /></filter>
      </defs>
      <ellipse cx="80" cy="288" rx="66" ry="8" fill="#a78bfa" opacity=".3" />
      <g stroke="#c4b5fd" strokeWidth="2" fill="#0d0b16" filter="url(#as-glow)">
        <rect x="18" y="96" width="124" height="112" rx="14" fill="#100d1c" />
        <path d="M40 200 L34 282 L66 282 L74 214 Z" /><path d="M120 200 L126 282 L94 282 L86 214 Z" />
        <path d="M34 98 C34 88 126 88 126 98 L130 210 L30 210 Z" />
        <path d="M34 108 L4 186 L22 194 L48 132 Z" />
        {/* right arm raised, projecting the hologram */}
        <path d="M126 108 L160 52 L146 42 L112 100 Z" />
        <rect x="62" y="130" width="36" height="24" rx="3" stroke="#22d3ee" />
        <circle cx="80" cy="54" r="58" />
      </g>
      <circle cx="154" cy="44" r="5" fill="#22d3ee" filter="url(#as-glow)" />
      <g transform="translate(80 58)">
        <g clipPath="url(#as-visor)">
          <image href={photo.src} x="-56" y="-48" width="112" height="112" preserveAspectRatio="xMidYMid slice" filter="url(#as-duo)" />
          <rect x="-60" y="-50" width="120" height="100" fill="url(#as-scan)" />
          <rect className="cl-visor-glass" x="-60" y="-50" width="120" height="100" fill="url(#as-glass)" />
          <path d="M-46 -6 C-46 -40 46 -40 46 -6" fill="none" stroke="#fff" strokeWidth="2" opacity=".35" />
        </g>
        <path d="M-46 -6 C-46 -40 46 -40 46 -6 C46 26 26 40 0 40 C-26 40 -46 26 -46 -6 Z" fill="none" stroke="#22d3ee" strokeWidth="2.5" filter="url(#as-glow)" />
      </g>
    </svg>
  );
}

/** Wide neon planet surface spanning the bottom of the stage. */
function Surface() {
  const meridians = useMemo(() => {
    // points along the horizon curve M0 400 Q720 120 1440 400, fanned towards the viewer
    return Array.from({ length: 13 }, (_, i) => {
      const t = (i + 0.5) / 13;
      const x = 1440 * t;
      const y = (1 - t) ** 2 * 400 + 2 * (1 - t) * t * 120 + t * t * 400;
      return `M${x.toFixed(1)} ${y.toFixed(1)} L${(720 + (x - 720) * 2.2).toFixed(1)} 420`;
    });
  }, []);
  return (
    <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-[34vh] w-full" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="sf-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0e7490" stopOpacity=".5" />
          <stop offset=".55" stopColor="#07060b" stopOpacity=".95" />
        </linearGradient>
        <clipPath id="sf-clip"><path d="M0 400 Q720 120 1440 400 Z" /></clipPath>
        <filter id="sf-glow" x="-5%" y="-50%" width="110%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      <path d="M0 400 Q720 120 1440 400 Z" fill="url(#sf-fill)" />
      <g clipPath="url(#sf-clip)" stroke="#22d3ee" fill="none" opacity=".22" vectorEffect="non-scaling-stroke">
        {[60, 120, 180, 230].map((d) => <path key={d} d={`M0 400 Q720 ${120 + d} 1440 400`} vectorEffect="non-scaling-stroke" />)}
        {meridians.map((d) => <path key={d} d={d} vectorEffect="non-scaling-stroke" />)}
      </g>
      <path d="M0 400 Q720 120 1440 400" fill="none" stroke="#22d3ee" strokeWidth="10" opacity=".45" filter="url(#sf-glow)" />
      <path d="M0 400 Q720 120 1440 400" fill="none" stroke="#67e8f9" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/* ───────────────────────── Crew stage ─────────────────────────
   Rendered inside the pinned hero (see Hero.tsx) so the galaxy, the
   rocket fly-by, the landing and the lift-off are one continuous shot. */

export function CrewStage() {
  return (
    <div className="crew-layer pointer-events-none absolute inset-0 z-20 [--astro:clamp(64px,8vw,132px)] [--rocket:clamp(60px,7vw,112px)] short:[--astro:min(64px,16vh)] short:[--rocket:min(56px,14vh)]">
      <div className="cl-surface absolute inset-x-0 bottom-0 h-[34vh]">
        <Surface />
      </div>

      {/* Copy: stays on screen from landing to lift-off */}
      <div className="cl-copy relative z-20 mx-auto max-w-7xl px-5 pt-20 sm:px-8 sm:pt-32 short:pt-20">
        <div className="max-w-[520px] lg:max-w-[400px] xl:max-w-[520px]">
          <p className="cl-fade font-mono text-xs uppercase tracking-[0.35em] text-cyan">Sector 01 · Crew profile</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl short:mt-2 short:text-4xl">
            <span className="block overflow-hidden"><SplitChars text="Code meets" /></span>
            <span className="block overflow-hidden"><SplitChars text="craft." charClass="text-gradient" /></span>
          </h2>
          <p className="cl-fade mt-4 text-sm leading-relaxed text-fg/85 sm:mt-6 sm:text-lg short:hidden">
            I build interfaces that feel effortless and systems that scale quietly behind them.
            <span className="hidden sm:inline"> From 1,500-field medical records to secure banking journeys and agentic GenAI tools, I care about performance, clean architecture and teams that ship with confidence.</span>
          </p>
        </div>
      </div>

      {/* Dust at the landing zone */}
      <svg style={{ filter: "blur(7px)" }} className="cl-dust absolute bottom-[7vh] left-[78%] z-10 w-[clamp(150px,18vw,280px)] -translate-x-1/2 md:left-[74%]" viewBox="0 0 280 80" aria-hidden>
        {[[60, 50, 26], [100, 58, 20], [140, 62, 16], [180, 58, 20], [220, 50, 26], [40, 60, 14], [240, 60, 14]].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#a5f3fc" />
        ))}
      </svg>

      {/* Rocket: final resting position; GSAP flies it in */}
      <div className="cl-rocket absolute bottom-[9vh] left-[78%] z-10 w-[var(--rocket)] -translate-x-1/2 md:left-[74%]">
        <Rocket />
      </div>

      {/* Astronaut */}
      <div className="cl-astro absolute bottom-[10.5vh] left-[40%] z-10 w-[var(--astro)] -translate-x-1/2 md:left-[60%]">
        <Astronaut />
      </div>

      {/* Hologram crew card projected from the astronaut */}
      <div className="cl-card absolute left-1/2 z-30 w-[min(80vw,290px)] -translate-x-1/2 md:left-[60%]" style={{ bottom: "calc(10.5vh + var(--astro) * 1.81 + 26px)" }}>
        <div className="relative overflow-hidden rounded-2xl border border-cyan/40 bg-[#06141c]/80 p-4 shadow-[0_0_50px_rgba(34,211,238,0.25)] backdrop-blur-md">
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgba(34,211,238,0.07)_0_1px,transparent_1px_4px)]" />
          <div className="relative flex items-center gap-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-cyan/50 sm:h-20 sm:w-20 short:h-12 short:w-12">
              <Image src={photo} alt={`Photo of ${profile.name}`} fill sizes="80px" className="object-cover object-[50%_25%]" placeholder="blur" />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-cyan">Crew ID · ARJUN-01</p>
              <p className="mt-1 font-display text-lg font-bold leading-tight">{profile.name}</p>
              <p className="text-xs text-fg/75">{profile.role}</p>
              <p className="mt-1 flex items-center gap-1 text-[11px] text-muted short:hidden"><FiMapPin className="h-3 w-3" /> {profile.location.split(",").slice(0, 2).join(",")}</p>
            </div>
          </div>
          <div className="relative mt-3 flex items-center justify-between border-t border-cyan/20 pt-2 font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="text-emerald-300">● Open to missions</span>
            <span className="text-cyan">7+ yrs</span>
          </div>
        </div>
        {/* projection beam down to the astronaut's raised hand */}
        <div className="cl-beam absolute left-[62%] top-full hidden h-[30px] w-28 -translate-x-1/2 bg-gradient-to-b from-cyan/40 to-cyan/0 [clip-path:polygon(0_0,100%_0,62%_100%,52%_100%)] md:block" />
      </div>

      {/* HUD readouts */}
      <div className="cl-hud absolute inset-x-0 bottom-3 z-20 mx-auto flex max-w-7xl justify-between px-5 font-mono text-[10px] uppercase tracking-[0.25em] sm:bottom-5 sm:px-8 sm:text-[11px]">
        <span className="cl-alt whitespace-nowrap text-cyan/80">ALT 1240.0 m · VEL 23.8 m/s</span>
        <span className="relative">
          <span className="cl-status whitespace-nowrap text-emerald-300">● Touchdown<span className="hidden sm:inline"> confirmed</span></span>
          <span className="cl-status-2 absolute right-0 top-0 whitespace-nowrap text-amber">▲ Lift-off<span className="hidden sm:inline"> · next stop: mission log</span></span>
        </span>
      </div>
    </div>
  );
}

/**
 * Appends the crew sequence to the hero's pinned timeline, starting at
 * its "crew" label: the surface rises, the rocket finishes its fly-by and
 * lands, the astronaut shows the profile, climbs back aboard and lifts off.
 * Call it inside the hero's gsap context so the selectors are scoped.
 */
export function crewSequence(tl: gsap.core.Timeline, root: HTMLElement) {
  const W = () => window.innerWidth;
  const H = () => window.innerHeight;
  const small = () => W() < 768;
  const altEl = root.querySelector<HTMLElement>(".cl-alt");
  const alt = { v: 1240 };
  const writeAlt = () => {
    if (altEl) altEl.textContent = W() < 640 ? `ALT ${alt.v.toFixed(1)} m` : `ALT ${alt.v.toFixed(1)} m · VEL ${(alt.v / 52).toFixed(1)} m/s`;
  };
  const hatch = () => ({ x: (small() ? 0.36 : 0.12) * W(), y: -H() * 0.04, scale: 0.45, opacity: 0 });

  // SVG origins are set through GSAP (a CSS transform-box would offset GSAP's matrix)
  gsap.set([".cl-flame", ".cl-flame-inner", ".cl-legs"], { transformOrigin: "50% 0%" });
  gsap.to(".cl-beacon", { opacity: 0.25, duration: 0.7, repeat: -1, yoyo: true, ease: "sine.inOut" });
  gsap.to(".cl-flame-inner", { scaleX: 0.8, scaleY: 0.92, duration: 0.07, repeat: -1, yoyo: true, ease: "none" });

  gsap.set(".cl-surface", { yPercent: 101 });
  gsap.set([".cl-hud", ".cl-status", ".cl-status-2", ".cl-beam", ".cl-astro"], { opacity: 0 });
  gsap.set(".cl-copy .char", { yPercent: 110, opacity: 0 });
  gsap.set(".cl-fade", { y: 30, opacity: 0 });
  gsap.set(".cl-card", { opacity: 0, scaleY: 0, transformOrigin: "50% 100%" });
  gsap.set(".cl-legs", { scaleY: 0 });
  gsap.set(".cl-dust circle", { scale: 0, opacity: 0, transformOrigin: "50% 50%" });

  // Surface rises, copy reveals, rocket completes its fly-by across the top
  tl.to(".cl-surface", { yPercent: 0, duration: 0.9, ease: "power2.out" }, "crew")
    .to(".cl-hud", { opacity: 1, duration: 0.3 }, "crew+=0.5")
    .to(".cl-copy .char", { yPercent: 0, opacity: 1, stagger: 0.015, duration: 0.5, ease: "power3.out" }, "crew+=0.2")
    .to(".cl-fade", { y: 0, opacity: 1, stagger: 0.08, duration: 0.4, ease: "power2.out" }, "crew+=0.3")
    .to(".cl-rocket", { x: () => W() * 0.12, y: () => -H() * 0.66, rotation: 104, duration: 1, ease: "sine.inOut" }, "crew")
    // Swing upright above the landing zone
    .addLabel("swing", "crew+=1")
    .to(".cl-rocket", { x: () => W() * 0.01, y: () => -H() * 0.46, rotation: 0, duration: 0.55, ease: "power1.inOut" }, "swing")
    // Powered descent
    .addLabel("descent", "swing+=0.55")
    .to(".cl-rocket", { x: 0, y: 0, duration: 0.95, ease: "power2.out" }, "descent")
    .fromTo(alt, { v: 1240 }, { v: 0, duration: 0.95, ease: "power2.out", onUpdate: writeAlt }, "descent")
    .fromTo(".cl-flame", { scaleY: 1.5 }, { scaleY: 0.55, duration: 0.9, immediateRender: false }, "descent")
    .to(".cl-legs", { scaleY: 1, duration: 0.3 }, "descent+=0.55")
    // Touchdown
    .addLabel("touchdown", "descent+=0.95")
    .to(".cl-flame", { scaleY: 0, opacity: 0, duration: 0.12 }, "touchdown")
    .to(".cl-dust circle", { scale: 1, opacity: 0.5, stagger: 0.02, duration: 0.22 }, "touchdown-=0.05")
    .to(".cl-status", { opacity: 1, duration: 0.1 }, "touchdown")
    .to(".cl-dust circle", { opacity: 0.1, x: (i) => (i % 2 ? 46 : -46), duration: 0.45 }, "touchdown+=0.2")
    // Hatch opens, astronaut steps out
    .to(".cl-hatch-door", { scaleX: 0.12, transformOrigin: "0% 50%", duration: 0.25 }, "touchdown+=0.2")
    .fromTo(".cl-astro", { ...hatch(), transformOrigin: "50% 100%" }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.65, ease: "power2.out", immediateRender: false }, "touchdown+=0.45")
    // Visor clears, hologram profile projects up
    .to(".cl-visor-glass", { opacity: 0, duration: 0.3 }, "touchdown+=1.1")
    .to(".cl-beam", { opacity: 1, duration: 0.15 }, "touchdown+=1.4")
    .to(".cl-card", { opacity: 1, scaleY: 1, duration: 0.4, ease: "back.out(1.4)" }, "touchdown+=1.4")
    .addLabel("profile", "touchdown+=1.8")
    // Hold on the profile, then the card folds away and the astronaut climbs back aboard
    .addLabel("depart", "profile+=0.9")
    .to(".cl-card", { opacity: 0, scaleY: 0, duration: 0.3, ease: "power2.in" }, "depart")
    .to(".cl-beam", { opacity: 0, duration: 0.1 }, "depart")
    .to(".cl-visor-glass", { opacity: 1, duration: 0.2 }, "depart+=0.25")
    .to(".cl-astro", { x: () => hatch().x, y: () => hatch().y, scale: 0.45, opacity: 0, duration: 0.6, ease: "power2.in" }, "depart+=0.35")
    .to(".cl-hatch-door", { scaleX: 1, duration: 0.2 }, "depart+=0.95")
    .to(".cl-status", { opacity: 0, duration: 0.1 }, "depart+=1.05")
    .to(".cl-status-2", { opacity: 1, duration: 0.1 }, "depart+=1.1")
    // Ignition and lift-off
    .addLabel("ignite", "depart+=1.1")
    .to(".cl-flame", { opacity: 1, scaleY: 1.6, duration: 0.25 }, "ignite")
    .to(".cl-dust circle", { scale: 1.25, opacity: 0.55, x: 0, stagger: 0.02, duration: 0.2 }, "ignite")
    .addLabel("liftoff", "ignite+=0.3")
    .to(".cl-legs", { scaleY: 0, duration: 0.2 }, "liftoff+=0.15")
    .to(".cl-rocket", { y: () => -H() * 1.35, duration: 1, ease: "power2.in" }, "liftoff")
    .to(alt, { v: 2400, duration: 1, ease: "power2.in", onUpdate: writeAlt }, "liftoff")
    .to(".cl-dust circle", { opacity: 0, x: (i) => (i % 2 ? 90 : -90), duration: 0.5 }, "liftoff+=0.2")
    .to({}, { duration: 0.25 });
}

/* ───────────────────────── After the landing ───────────────────────── */

export default function About() {
  return (
    <section id="about" className="relative">
      <AboutDetails />
    </section>
  );
}

function AboutDetails() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
        const end = Number(el.dataset.value);
        const obj = { v: 0 };
        gsap.to(obj, { v: end, duration: 2.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" }, onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString(); } });
      });
      gsap.from(".stat-card", { y: 50, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".stat-grid", start: "top 85%" } });
      gsap.from(".about-more", { y: 40, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 85%" } });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} id="about-details" className="mx-auto grid max-w-7xl gap-10 px-5 pb-28 pt-20 sm:px-8 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="about-more max-w-xl text-lg leading-relaxed text-muted">{profile.summary}</p>
        <div className="about-more edu-card glass mt-8 flex items-center gap-5 rounded-2xl p-6">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet to-cyan text-2xl text-ink">
            <FiBookOpen />
          </div>
          <div className="min-w-0">
            <p className="font-display text-lg font-bold">{education.degree}</p>
            <p className="text-sm text-muted">{education.school}</p>
            <p className="mt-1 font-mono text-xs text-cyan">{education.period} · {education.score}</p>
          </div>
        </div>
      </div>
      <div className="stat-grid grid grid-cols-2 gap-4">
        {profile.stats.map((s) => (
          <div key={s.label} className="stat-card glass group relative overflow-hidden rounded-2xl p-6">
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-violet/20 blur-2xl transition-transform duration-700 group-hover:scale-[2.5]" />
            <p className="relative font-display text-4xl font-extrabold sm:text-5xl">
              <span className="stat-num" data-value={s.value}>0</span>
              <span className="text-gradient">{s.suffix}</span>
            </p>
            <p className="relative mt-2 text-sm text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
