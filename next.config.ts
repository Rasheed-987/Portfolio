import type { NextConfig } from "next";

// Set EXPORT=true to produce a fully static site in ./out
// (useful for GitHub Pages or any static host). Vercel does not need this.
const isStaticExport = process.env.EXPORT === "true";

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export", images: { unoptimized: true } } : {}),
};

export default nextConfig;
