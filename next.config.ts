import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  async redirects() {
    // The book used to live at /book; it is the home page now.
    return [{ source: "/book", destination: "/", permanent: true }];
  },
};

export default nextConfig;
