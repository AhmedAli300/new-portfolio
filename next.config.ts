import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    // @ts-ignore - this might not be in the type yet depending on the version
    allowedDevOrigins: ["192.168.1.4"]
  }
};

export default nextConfig;
