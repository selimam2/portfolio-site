import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Math Blitz (/game) was removed; send old links to the home page.
  async redirects() {
    return [
      { source: "/game", destination: "/", permanent: true },
      // Build 4 links to the original spelling.
      { source: "/gimflip/:path*", destination: "/glimflip/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
