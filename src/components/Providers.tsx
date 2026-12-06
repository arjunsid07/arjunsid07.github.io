"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Ctx = {
  loaded: boolean;
  setLoaded: (v: boolean) => void;
  scrollTo: (target: string | number) => void;
};

const AppContext = createContext<Ctx>({ loaded: false, setLoaded: () => {}, scrollTo: () => {} });
export const useApp = () => useContext(AppContext);

/**
 * Some nav targets live inside a pinned timeline (e.g. the galaxy and the
 * crew landing), so they have no element of their own to scroll to. Those
 * register a function returning the scroll position instead.
 */
const anchors = new Map<string, () => number>();
export function registerAnchor(selector: string, resolve: () => number) {
  anchors.set(selector, resolve);
  return () => { if (anchors.get(selector) === resolve) anchors.delete(selector); };
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({ duration: reduce ? 0.6 : 1.25, smoothWheel: !reduce });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
    window.scrollTo(0, 0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (loaded) {
      document.body.classList.remove("is-loading");
      lenis.start();
      // Layout settles after the loader leaves: recalc every pin/trigger.
      requestAnimationFrame(() => ScrollTrigger.refresh());
    } else {
      document.body.classList.add("is-loading");
      lenis.stop();
    }
  }, [loaded]);

  const scrollTo = (target: string | number) => {
    const resolve = typeof target === "string" ? anchors.get(target) : undefined;
    const dest = resolve ? resolve() : target;
    lenisRef.current?.scrollTo(dest as string | number, { offset: 0, duration: resolve ? 2.2 : 1.6 });
  };

  return <AppContext.Provider value={{ loaded, setLoaded, scrollTo }}>{children}</AppContext.Provider>;
}
