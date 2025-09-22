import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    turbo: {
      // Enable Turbopack optimizations
    },
  },
  images: {
    domains: ["localhost"],
    formats: ["image/webp", "image/avif"],
  },
  async rewrites() {
    // Proxy API requests to the backend during development
    return [
      {
        source: "/api/:path*",
        destination: `${process.env.API_URL || "http://localhost:3001"}/:path*`,
      },
    ];
  },
  // Enable strict mode for better development experience
  reactStrictMode: true,
  // Disable x-powered-by header for security
  poweredByHeader: false,
};

export default nextConfig;
