import type { NextConfig } from "next";

// E2B sandbox HTTPS proxy host — allow dev resources (webpack-hmr etc.)
const e2bHost = process.env.E2B_DEV_HOST || "3000-ie1ww2f8fsfsei8ywd565.e2b.app";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  devIndicators: false,
  // Next.js 16+ blocks cross-origin requests to dev resources by default.
  // The E2B sandbox HTTPS proxy serves the app under a different origin.
  allowedDevOrigins: [e2bHost, "*.e2b.app"],
};

export default nextConfig;
