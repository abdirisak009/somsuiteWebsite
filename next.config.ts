import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "standalone",
  // Resolve @/ to src for existing components
  transpilePackages: [],
};

export default nextConfig;
