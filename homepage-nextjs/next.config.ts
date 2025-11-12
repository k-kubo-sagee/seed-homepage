import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/seed-homepage',  // github pageでのみ使用
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
