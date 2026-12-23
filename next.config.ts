import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Landing page: khách chủ yếu vào lần đầu → nhúng CSS (Tailwind, nhỏ) vào HTML, bỏ request CSS chặn render
  experimental: { inlineCss: true },
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 90],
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
