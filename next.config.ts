import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "yoursite.com",
        pathname: "/wp-content/**",
      },
    ],
  },
};

export default nextConfig;
