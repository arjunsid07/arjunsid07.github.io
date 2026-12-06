import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { profile } from "@/data/profile";

// Self-hosted variable fonts (OFL-1.1, from Fontsource) so builds never
// depend on fetching from Google Fonts.
// Sora uses static weights: the variable file's overlapping contours show up in the outlined (text-stroke) headings.
const sora = localFont({
  src: [
    { path: "../assets/fonts/sora-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/sora-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../assets/fonts/sora-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../assets/fonts/sora-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-display-src",
  display: "swap",
});
const inter = localFont({ src: "../assets/fonts/inter-latin-wght-normal.woff2", weight: "100 900", variable: "--font-body-src", display: "swap" });
const mono = localFont({ src: "../assets/fonts/jetbrains-mono-latin-wght-normal.woff2", weight: "100 800", variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: `${profile.name} · ${profile.role}`,
  description: profile.summary,
  keywords: ["Arjun Sidana", "Full-Stack Developer", "React", "Next.js", "Node.js", "Java", "GenAI", "LangChain", "Portfolio"],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} · ${profile.role}`,
    description: profile.summary,
    type: "website",
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='%238b5cf6'/><stop offset='.5' stop-color='%2322d3ee'/><stop offset='1' stop-color='%23f472b6'/></linearGradient></defs><rect width='64' height='64' rx='16' fill='url(%23g)'/><text x='32' y='42' font-family='Arial Black,Arial' font-weight='900' font-size='26' text-anchor='middle' fill='%2307060b'>AS</text></svg>",
  },
};

export const viewport: Viewport = { themeColor: "#07060b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} ${mono.variable}`}>
      <body className="is-loading">{children}</body>
    </html>
  );
}
