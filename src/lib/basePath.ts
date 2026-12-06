// Prefix public-folder paths with the GitHub Pages sub-path (e.g. /arjun-portfolio).
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const withBase = (p: string) => (p.startsWith("http") ? p : `${basePath}${p}`);
