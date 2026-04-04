import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.9experttraining.com",
      },
    ],
  },
};

export default nextConfig;
