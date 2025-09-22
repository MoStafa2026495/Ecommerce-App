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
  // Configure webpack to handle server-side dependencies
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Don't include bcryptjs in client-side bundles
      config.resolve.fallback = {
        ...config.resolve.fallback,
        bcrypt: false,
        bcryptjs: false,
      };
    }
    return config;
  },
  // Ensure server components are properly bundled
  experimental: {
    serverComponentsExternalPackages: ['bcryptjs'],
  },
  // Exclude node_modules from being bundled in serverless functions
  experimental: {
    serverComponentsExternalPackages: ['bcryptjs'],
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
};

export default nextConfig;
