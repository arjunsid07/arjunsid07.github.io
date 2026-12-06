"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { FiAward, FiStar } from "react-icons/fi";
import { FaCrown, FaTrophy } from "react-icons/fa";
import { achievements } from "@/data/profile";
import { SectionHeading } from "./ui";

const ICONS = { award: FiAward, crown: FaCrown, star: FiStar, trophy: FaTrophy } as const;
const GLOWS = ["#a78bfa", "#fbbf24", "#22d3ee", "#f472b6"];

// One small constellation per award (points in a 140×90 box, edges as index pairs)
const CONSTELLATIONS: { pts: [number, number][]; edges: [number, number][] }[] = [
  { pts: [[10, 70], [38, 48], [66, 56], [92, 28], [128, 18], [104, 70]], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5]] },
  { pts: [[18, 20], [52, 34], [84, 14], [70, 62], [120, 46], [130, 80]], edges: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [2, 4]] },
  { pts: [[70, 8], [58, 40], [24, 44], [52, 62], [40, 86], [70, 70], [100, 86], [88, 62], [116, 44], [82, 40]], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 0]] },
  { pts: [[12, 30], [44, 18], [76, 30], [108, 18], [128, 52], [92, 76], [52, 68]], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 2]] },
];

export default function Achievements() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.from(".ach-card", {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ".ach-grid", start: "top 85%" },
      });
      gsap.fromTo(".ach-line", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut", stagger: 0.06, scrollTrigger: { trigger: ".ach-grid", start: "top 80%" } });
      gsap.utils.toArray<SVGCircleElement>(".ach-star").forEach((el, i) => {
        gsap.to(el, { opacity: 0.35, duration: 1 + (i % 5) * 0.3, repeat: -1, yoyo: true, ease: "sine.inOut", delay: (i % 7) * 0.2 });
      });
      gsap.from(".ach-icon", { scale: 0.4, opacity: 0, duration: 0.7, ease: "back.out(2)", stagger: 0.1, delay: 0.25, scrollTrigger: { trigger: ".ach-grid", start: "top 85%" } });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="achievements" className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-40">
      <SectionHeading index="05" eyebrow="Constellations" title="Hall of fame" />
      <div className="ach-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a, i) => {
          const Icon = ICONS[a.icon as keyof typeof ICONS];
          const glow = GLOWS[i % GLOWS.length];
          return (
            <div
              key={a.title}
              className="ach-card conic-border group relative overflow-hidden rounded-3xl bg-ink-2 p-7 transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_60px_-20px_var(--glow)]"
              style={{ ["--glow" as string]: glow, ["--glow2" as string]: `${glow}55`, background: `linear-gradient(180deg, ${glow}1a 0%, transparent 55%), #0e0c16` }}
            >
              <svg className="pointer-events-none absolute right-3 top-3 w-[48%] overflow-visible" viewBox="0 0 140 90" aria-hidden>
                {CONSTELLATIONS[i % CONSTELLATIONS.length].edges.map(([a1, b1], k) => {
                  const { pts } = CONSTELLATIONS[i % CONSTELLATIONS.length];
                  return <line key={k} className="ach-line" x1={pts[a1][0]} y1={pts[a1][1]} x2={pts[b1][0]} y2={pts[b1][1]} stroke={glow} strokeWidth="0.8" opacity=".55" pathLength={1} strokeDasharray="1" strokeDashoffset="1" />;
                })}
                {CONSTELLATIONS[i % CONSTELLATIONS.length].pts.map(([x, y], k) => (
                  <circle key={k} className="ach-star" cx={x} cy={y} r={k % 3 === 0 ? 2.4 : 1.6} fill="#fff" style={{ filter: `drop-shadow(0 0 3px ${glow})` }} />
                ))}
              </svg>
              <div className="ach-icon relative grid h-16 w-16 place-items-center rounded-2xl text-3xl transition-transform duration-500 group-hover:scale-110" style={{ background: `${glow}22`, color: glow, boxShadow: `0 0 40px ${glow}55` }}>
                <Icon />
              </div>
              <h3 className="relative mt-8 font-display text-2xl font-bold">{a.title}</h3>
              <p className="relative mt-1 font-mono text-xs uppercase tracking-widest" style={{ color: glow }}>
                {a.org}
              </p>
              <p className="relative mt-4 text-sm leading-relaxed text-muted">{a.detail}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
