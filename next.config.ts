import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',  // Allow all domains in development
      },
    ],
    // Disable image optimization in development to prevent errors
    unoptimized: process.env.NODE_ENV === 'development',
  },
  // Disable React strict mode to prevent double rendering in development
  reactStrictMode: false,
};

export default nextConfig;
