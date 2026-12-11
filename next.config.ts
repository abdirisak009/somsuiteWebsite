import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "standalone",
  // Resolve @/ to src for existing components
  transpilePackages: [],
  // Uploaded images are stored as "/public/files/…" (no host), so they keep
  // working when the backend moves. The backend reads them from MinIO or disk.
  async rewrites() {
    const backend = process.env.NEXT_PUBLIC_CMS_API_URL?.trim().replace(/\/+$/, "");
    return backend
      ? [{ source: "/public/files/:path*", destination: `${backend}/public/files/:path*` }]
      : [];
  },
};

export default nextConfig;
