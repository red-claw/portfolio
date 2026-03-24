import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Port 3003 is set via package.json dev/start scripts
  // ISR configured at page level (revalidate export)
  // GitHub API calls use built-in fetch caching
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
    ],
  },
};

export default nextConfig;
