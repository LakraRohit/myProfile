import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for deployment as a static site
  output: "export",

  // Disable image optimization for static export (next/image requires a server)
  images: {
    unoptimized: true,
  },

  // Turbopack configuration (Next.js 16+ default bundler)
  // Three.js components are loaded with ssr: false via next/dynamic,
  // so no special bundler configuration is needed for them.
  turbopack: {},
};

export default nextConfig;
