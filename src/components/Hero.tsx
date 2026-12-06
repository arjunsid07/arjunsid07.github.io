"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FiArrowDownRight, FiDownload } from "react-icons/fi";
import { registerAnchor, useApp } from "./Providers";
import { Magnetic, SplitChars } from "./ui";
import { CrewStage, crewSequence } from "./About";
import { beltGroups, galaxySkills, profile } from "@/data/profile";
import { galaxyState } from "@/lib/galaxyState";
import { withBase } from "@/lib/basePath";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function RoleRotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-flex h-[1.3em] w-full max-w-[28ch] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={i}
          initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-gradient absolute left-0 whitespace-nowrap font-semibold"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const { loaded, scrollTo } = useApp();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.set(".hero-line .char", { yPercent: 120, rotate: 6 });
      gsap.set(".hero-fade", { y: 30, opacity: 0 });
      gsap.set(".hero-scene", { opacity: 0, scale: 1.25 });
      gsap.set(".sk-hud", { autoAlpha: 0 });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!loaded) return;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.to(".hero-scene", { opacity: 1, scale: 1, duration: 2.2, ease: "power3.out" })
        .to(".hero-line .char", { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.04 }, 0.15)
        .to(".hero-fade", { y: 0, opacity: 1, duration: 1, stagger: 0.1 }, 0.6);

      // One pinned shot: hero → full-screen skill galaxy → rocket fly-by → landing → lift-off
      const W = () => window.innerWidth;
      const H = () => window.innerHeight;
      galaxyState.focus = 0;
      galaxyState.recede = 0;
      const st = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${H() * 4.2}`, refreshPriority: 10, pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true },
      });
      // 1. Hero copy leaves; galaxy flies to full screen with the skill HUD
      st.to(".hero-line-1", { xPercent: -14, duration: 0.9 }, 0)
        .to(".hero-line-2", { xPercent: 14, duration: 0.9 }, 0)
        .to(".hero-content", { yPercent: -10, autoAlpha: 0, duration: 0.7, ease: "power1.in" }, 0)
        .to([".hero-cue", ".hero-grid"], { autoAlpha: 0, duration: 0.3 }, 0)
        .to(galaxyState, { focus: 1, duration: 1, ease: "power1.inOut" }, 0)
        .fromTo(".sk-hud", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" }, 0.55)
        .addLabel("galaxy", 1.05)
        // 2. Rocket noses in from the left while you explore the galaxy
        .fromTo(".cl-rocket", { x: () => -W() * 0.95, y: () => -H() * 0.34, rotation: 78 }, { x: () => -W() * 0.8, y: () => -H() * 0.38, rotation: 80, duration: 0.6, ease: "power2.out" }, 1.4)
        // 3. Galaxy recedes as the landing surface rises
        .addLabel("recede", 2.15)
        .to(".sk-hud", { autoAlpha: 0, y: -30, duration: 0.35 }, "recede")
        .to(galaxyState, { recede: 1, duration: 1, ease: "power1.inOut" }, "recede")
        .to(".hero-scene-scroll", { opacity: 0.3, duration: 1 }, "recede")
        .addLabel("crew", "recede+=0.15");
      crewSequence(st, root.current!);
      // Created after the loader, so make sure every trigger below it is measured after this pin
      ScrollTrigger.sort();
      ScrollTrigger.refresh();

      const offStack = registerAnchor("#stack", () => st.scrollTrigger!.labelToScroll("galaxy") + H() * 0.15);
      const offAbout = registerAnchor("#about", () => st.scrollTrigger!.labelToScroll("profile"));
      return () => { offStack(); offAbout(); };
    },
    { scope: root, dependencies: [loaded] },
  );

  return (
    <section ref={root} id="home" className="relative flex h-[100svh] items-center overflow-hidden">
      <div className="hero-grid bg-grid pointer-events-none absolute inset-0" />
      <div className="hero-scene-scroll absolute inset-0"><div className="hero-scene absolute inset-0">
        <HeroScene /></div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="hero-content relative z-10 mx-auto w-full max-w-7xl px-5 pb-10 pt-[44svh] sm:px-8 sm:pb-0 sm:pt-28 short:pb-4 short:pt-20">
        <div className="hero-fade mb-5 inline-flex sm:mb-8 short:mb-3 short:py-1.5 items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-xs text-muted backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Open to new opportunities<span className="hidden min-[400px]:inline"> · {profile.location.split(",")[0]}</span>
        </div>

        <h1 className="font-display font-extrabold leading-[0.85] tracking-tighter">
          <span className="hero-line hero-line-1 block overflow-hidden pb-2 text-[min(15vw,17svh)] sm:text-[min(13vw,19svh)] xl:text-[min(11rem,19svh)]">
            <SplitChars text={profile.firstName.toUpperCase()} />
          </span>
          <span className="hero-line hero-line-2 block overflow-hidden pb-2 text-[min(15vw,17svh)] sm:pl-[8vw] sm:text-[min(13vw,19svh)] xl:pl-24 xl:text-[min(11rem,19svh)]">
            <SplitChars text={profile.lastName.toUpperCase()} charClass="text-outline" />
            
          </span>
        </h1>

        <p className="hero-fade mt-5 text-xl text-fg/90 max-[380px]:text-base sm:mt-8 sm:text-3xl short:mt-3 short:text-lg">
          <RoleRotator />
        </p>
        <p className="hero-fade mt-5 max-w-xl text-base max-sm:[@media(max-height:740px)]:hidden short:hidden leading-relaxed text-muted sm:text-lg">
          ~7 years crafting scalable web apps with <b className="text-fg">React</b>, <b className="text-fg">Next.js</b>, <b className="text-fg">Node</b>, <b className="text-fg">Java</b> &amp;{" "}
          <b className="text-fg">Python</b>, and integrating <b className="text-fg">GenAI</b> into real products.
        </p>

        <div className="hero-fade mt-7 flex flex-wrap sm:mt-10 short:mt-4 items-center gap-4">
          <Magnetic>
            <button suppressHydrationWarning onClick={() => scrollTo("#work")} data-cursor="Go" className="group relative overflow-hidden rounded-full bg-fg px-7 py-4 font-semibold text-ink short:py-2.5">
              <span className="absolute inset-0 translate-y-full rounded-full bg-gradient-to-r from-violet via-cyan to-pink transition-transform duration-500 ease-out group-hover:translate-y-0" />
              <span className="relative flex items-center gap-2">
                View my work <FiArrowDownRight className="transition-transform duration-300 group-hover:rotate-[-45deg]" />
              </span>
            </button>
          </Magnetic>
          <Magnetic>
            <a href={withBase(profile.resume)} download data-cursor="PDF" className="flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 font-semibold backdrop-blur short:py-2.5 transition hover:border-white/60">
              <FiDownload /> Résumé
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Full-screen galaxy HUD: replaces the old "tools of the trade" section */}
      <div className="sk-hud pointer-events-none absolute inset-0 z-20">
        <div className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-28 short:pt-20">
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-cyan">Sector 02 · Arsenal</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl short:text-3xl">
            Tools of the <span className="text-gradient">trade.</span>
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted sm:max-w-sm sm:text-base">
            {galaxySkills.length} core planets, {Object.keys(beltGroups).length} more in the asteroid belt.{" "}
            <span className="text-fg"><span className="hidden sm:inline">Hover</span><span className="sm:hidden">Tap</span> any of them to scan it.</span>
          </p>
        </div>
        <div className="absolute inset-x-0 bottom-5 mx-auto flex max-w-7xl justify-between px-5 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan/70 sm:px-8 sm:text-[11px]">
          <span>◎ Core · {galaxySkills.length} worlds</span>
          <span>Belt · {Object.keys(beltGroups).length} asteroids</span>
        </div>
      </div>

      <CrewStage />

      <div className="hero-cue absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 sm:block short:hidden [@media(max-height:820px)_and_(max-width:1279px)]:hidden">
      <button suppressHydrationWarning onClick={() => scrollTo("#stack")} className="hero-fade flex flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.35em] text-muted" aria-label="Scroll down">
        Scroll
        <span className="relative h-12 w-7 rounded-full border border-white/25">
          <motion.span className="absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 rounded-full bg-cyan" animate={{ y: [0, 18, 0], opacity: [1, 0.2, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
        </span>
      </button>
      </div>
    </section>
  );
}
