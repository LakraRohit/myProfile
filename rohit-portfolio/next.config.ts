import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Image optimization — Vercel handles this natively
  images: {
    unoptimized: true,
  },

  // Turbopack configuration (Next.js 16+ default bundler)
  turbopack: {},
};

export default nextConfig;
