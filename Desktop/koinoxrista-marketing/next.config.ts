import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ['@radix-ui/react-icons'],
  },
  // Ensure proper encoding for Greek characters
  generateEtags: false,
};

export default nextConfig;
