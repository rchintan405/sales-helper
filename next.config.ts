import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // Disable ESLint during builds — lint in CI separately
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Allow builds to succeed even with type errors
    ignoreBuildErrors: true,
  },
  serverExternalPackages: ["pdf-parse", "mammoth", "pdfmake"],
};

export default nextConfig;
