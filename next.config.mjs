/** @type {import('next').NextConfig} */
// BASE_PATH is injected by the GitHub Pages workflow (e.g. "/arjun-portfolio").
// Leave it empty for local dev or for a <username>.github.io repository.
const basePath = process.env.BASE_PATH || "";

const nextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
