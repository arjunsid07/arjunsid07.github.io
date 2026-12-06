"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useApp } from "./Providers";
import { Magnetic } from "./ui";
import { profile } from "@/data/profile";

const LINKS = [
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const { loaded, scrollTo } = useApp();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 300 && !open);
    setScrolled(y > 40);
  });

  const go = (id: string) => {
    setOpen(false);
    scrollTo(`#${id}`);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={loaded ? { y: hidden ? -100 : 0, opacity: 1 } : { y: -100, opacity: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: loaded && !scrolled ? 0.9 : 0 }}
        className="fixed inset-x-0 top-0 z-[80] px-4 pt-4 sm:px-8"
      >
        <nav className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 sm:px-6 ${scrolled ? "glass shadow-2xl shadow-black/40" : ""}`}>
          <button suppressHydrationWarning onClick={() => scrollTo(0)} className="group flex items-center gap-2" data-cursor="Top">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet via-cyan to-pink font-display text-sm font-extrabold text-ink transition-transform duration-500 group-hover:rotate-[360deg]">
              AS
            </span>
            <span className="hidden font-display text-sm font-bold tracking-wide whitespace-nowrap sm:block">{profile.name}</span>
          </button>

          <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
            {LINKS.map((l, i) => (
              <li key={l.id}>
                <Magnetic strength={0.3}>
                  <button suppressHydrationWarning onClick={() => go(l.id)} className="group relative whitespace-nowrap px-3 py-2 text-sm xl:px-4 text-muted transition-colors hover:text-fg">
                    <span className="mr-1 font-mono text-[10px] text-cyan/70">0{i + 1}</span>
                    {l.label}
                    <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-gradient-to-r from-violet to-cyan transition-transform duration-300 group-hover:scale-x-100" />
                  </button>
                </Magnetic>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Magnetic className="hidden sm:inline-block">
              <a href={`mailto:${profile.email}`} className="whitespace-nowrap rounded-full border border-white/15 px-5 py-2 text-sm font-semibold transition hover:border-transparent hover:bg-white hover:text-ink">
                Let&apos;s talk
              </a>
            </Magnetic>
            <button suppressHydrationWarning onClick={() => setOpen((o) => !o)} className="relative z-[90] grid h-10 w-10 place-items-center lg:hidden" aria-label="Toggle menu" aria-expanded={open}>
              <span className={`absolute h-0.5 w-6 bg-fg transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
              <span className={`absolute h-0.5 w-6 bg-fg transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[75] flex flex-col justify-center bg-ink-2 px-8"
          >
            {LINKS.map((l, i) => (
              <motion.button
                key={l.id}
                onClick={() => go(l.id)}
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 30, opacity: 0 }}
                transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-baseline gap-4 py-3 text-left font-display text-5xl font-extrabold short:py-1 short:text-3xl"
              >
                <span className="font-mono text-sm text-cyan">0{i + 1}</span>
                {l.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
