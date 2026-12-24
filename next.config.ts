import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  output: "standalone",
  images: {
    localPatterns: [
      { pathname: "/videos/thumbnails/**" },
      { pathname: "/images/**" },
      { pathname: "/film-posters/**" },
      { pathname: "/exhibit/**" },
      { pathname: "/kings-park-logo.jpeg" },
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
