import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "antiquewhite-cod-101242.hostingersite.com",
        pathname: "/wp-content/**",
      },
    ],
  },
};

export default nextConfig;
