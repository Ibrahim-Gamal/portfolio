import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // 75 is the default; 90 is used by the NovaStax phone and browser frames
  // (screens full of small text turn soft at 75)
  images: { qualities: [75, 90] },
  cacheComponents: true,
  partialPrefetching: true,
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
