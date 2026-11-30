import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  transpilePackages: ["@team/contracts"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
