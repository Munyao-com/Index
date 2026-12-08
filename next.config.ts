import type { NextConfig } from "next";

// Fully static build (`out/`) so the site can live on any free static host.
// Old Squarespace URLs are redirected by the host via public/_redirects.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
