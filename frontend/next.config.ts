import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    // Enable React Server Components
    serverComponentsExternalPackages: [],
  },
};

export default nextConfig;
