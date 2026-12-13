import type { NextConfig } from "next";

// Vercel runs the normal Next.js build. GitHub Pages can only serve static files, so the Pages
// workflow sets GITHUB_PAGES=true to produce a static export instead.
const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: isGitHubPages ? "export" : undefined,
  basePath: "/website-new",
  env: {
    NEXT_PUBLIC_BASE_PATH: "/website-new",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
