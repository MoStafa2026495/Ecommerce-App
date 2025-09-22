import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable static exports
  output: 'export',
  
  // Image optimization
  images: {
    unoptimized: true, // Required for static export
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Allow all domains
      },
    ],
  },
  
  // Disable React strict mode to prevent double rendering
  reactStrictMode: false,
  
  // Webpack configuration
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
  
  // External packages that should be bundled for server components
  serverExternalPackages: ['bcryptjs'],
  
  // Experimental features
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
};

export default nextConfig;
