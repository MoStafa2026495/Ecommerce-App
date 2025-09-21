import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',  // Allow all domains
      },
    ],
    // Disable image optimization to prevent deployment issues
    unoptimized: true,
  },
  // Disable React strict mode to prevent double rendering
  reactStrictMode: false,
  // Add output: 'standalone' for better Vercel compatibility
  output: 'standalone',
};

export default nextConfig;
