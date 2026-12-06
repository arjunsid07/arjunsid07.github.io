"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { FiArrowUp, FiCheck, FiX, FiGithub, FiLinkedin, FiMail, FiSend } from "react-icons/fi";
import { profile } from "@/data/profile";
import { useApp } from "./Providers";
import { Magnetic, SplitChars } from "./ui";

// Google Apps Script web-app URL (see docs/google-sheet-contact.md).
const SHEET_URL = process.env.NEXT_PUBLIC_SHEET_URL || "";

type Status = "idle" | "sending" | "sent" | "error";

function Field({ label, name, type = "text", textarea = false, required = true }: { label: string; name: string; type?: string; textarea?: boolean; required?: boolean }) {
  const cls =
    "peer w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 pb-3 pt-7 text-fg outline-none transition-all duration-300 placeholder-transparent focus:border-cyan/60 focus:bg-white/[0.06] focus:shadow-[0_0_0_4px_rgba(34,211,238,0.12)]";
  return (
    <label className="ct-field relative block">
      {textarea ? (
        <textarea suppressHydrationWarning name={name} required={required} placeholder={label} rows={5} className={`${cls} resize-none`} />
      ) : (
        <input suppressHydrationWarning name={name} type={type} required={required} placeholder={label} className={cls} />
      )}
      <span className="pointer-events-none absolute left-5 top-2.5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted transition-all duration-300 peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2.5 peer-focus:font-mono peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-[0.25em] peer-focus:text-cyan">
        {label}
      </span>
    </label>
  );
}

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const { scrollTo } = useApp();

  useGSAP(
    () => {
      gsap.from(".ct-big .char", {
        yPercent: 120, rotate: 10, opacity: 0, stagger: 0.03, duration: 1.1, ease: "expo.out",
        scrollTrigger: { trigger: ".ct-big", start: "top 85%" },
      });
      gsap.from(".ct-field, .ct-submit", { y: 40, opacity: 0, stagger: 0.08, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: formRef.current, start: "top 85%" } });
      gsap.from(".ct-link", { x: -30, opacity: 0, stagger: 0.08, duration: 0.7, scrollTrigger: { trigger: ".ct-links", start: "top 90%" } });
      gsap.fromTo(".ft-word", { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: ".ft-word", start: "top bottom", end: "bottom bottom", scrub: true } });
    },
    { scope: root },
  );

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("company_website")) return; // honeypot: bots fill hidden fields

    const payload = new URLSearchParams({
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      subject: String(data.get("subject") || ""),
      message: String(data.get("message") || ""),
      page: window.location.href,
      submittedAt: new Date().toISOString(),
    });

    if (!SHEET_URL) {
      // No sheet configured yet: fall back to the visitor's mail client.
      const body = `${payload.get("message")}\n\n— ${payload.get("name")} (${payload.get("email")})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(payload.get("subject") || "Hello from your portfolio")}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      // Apps Script doesn't send CORS headers; "no-cors" still delivers the POST.
      await fetch(SHEET_URL, { method: "POST", mode: "no-cors", body: payload });
      setStatus("sent");
      form.reset();
      setTimeout(() => setStatus("idle"), 6000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const links = [
    { href: `mailto:${profile.email}`, label: profile.email, icon: FiMail },
    { href: profile.linkedin, label: "linkedin.com/in/arjun-sidana", icon: FiLinkedin },
    { href: profile.github, label: "GitHub", icon: FiGithub },
  ];

  return (
    <section ref={root} id="contact" className="relative overflow-hidden pt-28 sm:pt-40">
      <div className="pointer-events-none absolute left-1/2 top-40 h-[60vmax] w-[60vmax] -translate-x-1/2 rounded-full bg-[conic-gradient(from_0deg,#8b5cf6,#22d3ee,#f472b6,#8b5cf6)] opacity-[0.12] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.35em] text-cyan">Sector 06 · Transmission</span>
        <h2 className="ct-big mt-5 font-display text-[15vw] font-extrabold leading-[0.85] tracking-tighter sm:text-[11vw] lg:text-[9.5rem]">
          <span className="block overflow-hidden"><SplitChars text="Let's build" /></span>
          <span className="block overflow-hidden"><SplitChars text="something" charClass="text-outline" /> <SplitChars text="great." charClass="text-gradient" /></span>
        </h2>

        <div className="mt-16 grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="max-w-sm text-lg text-muted">Have a role, a product idea or just want to talk React and GenAI? Drop a message and I'll get back to you.</p>
            <ul className="ct-links mt-10 space-y-4">
              {links.map(({ href, label, icon: Icon }) => (
                <li key={label} className="ct-link">
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex items-center gap-4 text-lg">
                    <span className="grid h-12 w-12 place-items-center rounded-full border border-white/10 transition-all duration-500 group-hover:rotate-[360deg] group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-violet group-hover:to-cyan group-hover:text-ink">
                      <Icon />
                    </span>
                    <span className="relative break-all">
                      {label}
                      <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-cyan transition-transform duration-500 group-hover:scale-x-100" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form ref={formRef} onSubmit={onSubmit} className="glass relative overflow-hidden rounded-[28px] p-6 sm:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" name="name" />
              <Field label="Email address" name="email" type="email" />
            </div>
            <div className="mt-5 space-y-5">
              <Field label="Subject" name="subject" required={false} />
              <Field label="Tell me about your project" name="message" textarea />
            </div>
            <input suppressHydrationWarning type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <div className="ct-submit mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-xs text-muted">{SHEET_URL ? "Usually replies within 24h" : "Opens your mail app"}</p>
              <Magnetic className="relative">
                {(status === "sending" || status === "sent") && (
                  <span aria-hidden className="pointer-events-none absolute inset-0">
                    {[0, 1, 2].map((k) => (
                      <span key={k} className="transmit-ring absolute inset-0 rounded-full border border-cyan" style={{ animationDelay: `${k * 0.45}s` }} />
                    ))}
                  </span>
                )}
                <button suppressHydrationWarning type="submit" disabled={status === "sending"} data-cursor="Send" className="group relative overflow-hidden rounded-full bg-fg px-8 py-4 font-semibold text-ink disabled:opacity-70">
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-violet via-cyan to-pink transition-transform duration-500 group-hover:translate-x-0" />
                  <span className="relative flex items-center gap-2">
                    {status === "sending" ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink border-t-transparent" /> Transmitting…
                      </>
                    ) : (
                      <>
                        Transmit message <FiSend className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                      </>
                    )}
                  </span>
                </button>
              </Magnetic>
            </div>

            <AnimatePresence>
              {(status === "sent" || status === "error") && (
                <motion.div
                  initial={{ clipPath: "circle(0% at 85% 90%)" }}
                  animate={{ clipPath: "circle(150% at 85% 90%)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                  className={`absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center ${status === "sent" ? "bg-gradient-to-br from-violet via-indigo-600 to-cyan" : "bg-gradient-to-br from-rose-600 to-orange-500"}`}
                >
                  <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.4, type: "spring", stiffness: 200 }} className="grid h-20 w-20 place-items-center rounded-full bg-white text-4xl text-ink">
                    {status === "sent" ? <FiCheck /> : <FiX />}
                  </motion.div>
                  <p className="font-display text-3xl font-bold">{status === "sent" ? "Transmission received!" : "Something went wrong"}</p>
                  <p className="text-white/85">{status === "sent" ? "Thanks for reaching out. I'll get back to you soon." : `Please email me directly at ${profile.email}.`}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative mt-32 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-8 sm:flex-row sm:px-8">
          <p className="font-mono text-xs text-muted">© {new Date().getFullYear()} {profile.name}. Built with Next.js, GSAP, Three.js & Framer Motion.</p>
          <Magnetic>
            <button suppressHydrationWarning onClick={() => scrollTo(0)} data-cursor="Up" className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-mono text-xs uppercase tracking-widest transition hover:bg-white hover:text-ink">
              Back to top <FiArrowUp />
            </button>
          </Magnetic>
        </div>
        <div className="relative overflow-hidden pt-10">
          <p className="ft-word relative select-none whitespace-nowrap text-center font-display text-[12.5vw] font-extrabold leading-[0.8] tracking-tighter text-gradient opacity-90">ARJUN SIDANA</p>
        </div>
        {/* Planet surface: the cruise rocket touches down on the pad at the top of the arc */}
        <div className="relative h-[max(220px,24vw)] overflow-hidden">
          <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 300" preserveAspectRatio="none">
            <defs>
              <linearGradient id="earth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#0e7490" stopOpacity=".45" />
                <stop offset=".6" stopColor="#07060b" stopOpacity="0" />
              </linearGradient>
              <filter id="earth-glow" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
            </defs>
            <path d="M-40 300 Q720 -20 1480 300 Z" fill="url(#earth)" />
            <path d="M-40 300 Q720 -20 1480 300" fill="none" stroke="#22d3ee" strokeWidth="8" opacity=".5" filter="url(#earth-glow)" />
            <path d="M-40 300 Q720 -20 1480 300" fill="none" stroke="#67e8f9" strokeWidth="1.5" />
            <g stroke="#22d3ee" fill="none" opacity=".18">
              {[50, 100, 150].map((d) => <path key={d} d={`M-40 300 Q720 ${-20 + d * 1.6} 1480 300`} vectorEffect="non-scaling-stroke" />)}
            </g>
          </svg>
          <span data-landing-pad className="absolute left-1/2 top-[46.67%] h-px w-px" />
          <p className="absolute inset-x-0 bottom-5 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-cyan/70">Mission complete<span className="hidden sm:inline"> · thanks for flying ARJUN-01</span></p>
        </div>
      </footer>
    </section>
  );
}
