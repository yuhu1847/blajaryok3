import type { NextConfig } from "next";

/**
 * BLAJAR.YOK — Next.js configuration.
 *
 * - Default mode: standard Next.js server build (`npm run build`).
 * - Static export mode: `npm run build:static` sets STATIC_EXPORT=true which
 *   enables `output: 'export'` and unoptimized images for GitHub Pages.
 * - `NEXT_PUBLIC_BASE_PATH` makes the app deployable under a sub-path
 *   (required for GitHub Pages project sites, e.g. "/blajaryok").
 *
 * The demo runs entirely on localStorage — no server-side auth or database is
 * required, which is what makes static export possible.
 */
const isStaticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  basePath,
  ...(isStaticExport
    ? {
        output: "export" as const,
        images: { unoptimized: true },
      }
    : {
        images: {
          remotePatterns: [{ protocol: "https", hostname: "**" }],
        },
      }),
};

export default nextConfig;
