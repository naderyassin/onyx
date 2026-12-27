import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: {
    // Hostinger's build host refuses loopback connections, so Turbopack's
    // loaders (PostCSS) run in worker threads instead of child processes.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  /* config options here */
};

export default nextConfig;
