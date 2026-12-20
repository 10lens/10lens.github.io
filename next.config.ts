import type { NextConfig } from "next";

/**
 * Two build modes:
 *  - default (server / Vercel): `npm run build` + `npm run start`
 *  - static export (GitHub Pages etc.): `STATIC_EXPORT=1` / `npm run build:pages`
 *
 * NEXT_PUBLIC_BASE_PATH is used for GitHub Pages project sites
 * (e.g. "/my-repo" for https://<user>.github.io/my-repo/).
 */
const isExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isExport ? { output: "export" as const, trailingSlash: true } : {}),
  ...(basePath ? { basePath } : {}),
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 78, 86],
    ...(isExport ? { unoptimized: true } : {}),
  },
};

export default nextConfig;
