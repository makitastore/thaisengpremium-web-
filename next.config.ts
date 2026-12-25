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
    // Old WordPress URLs.
    return [
      { source: "/shopping-cart", destination: "/cart", permanent: true },
      { source: "/my-account-2", destination: "/my-account", permanent: true },
      { source: "/wp-login.php", destination: "/login", permanent: true },
      { source: "/product-category/all", destination: "/shop", permanent: true },
    ];
  },
};

export default nextConfig;
