import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Set to "export" for static builds (Dockerfile.static)
  // Set to "standalone" for SSR builds (Dockerfile.ssr)
  // output: "export",
};

export default nextConfig;
