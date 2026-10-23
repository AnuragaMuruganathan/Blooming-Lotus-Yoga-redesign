import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    qualities: [70, 85],
    // One output format and a short width ladder keep the optimised-image cache on Vercel small
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [64, 128, 256, 384],
    minimumCacheTTL: 2678400,
    // Only our own asset folders go through the optimiser, so stray paths can't add cache entries
    localPatterns: [
      { pathname: "/images/**", search: "" },
      { pathname: "/badges/**", search: "" },
      { pathname: "/brand/**", search: "" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
