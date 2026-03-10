import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pps.services.adobe.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
