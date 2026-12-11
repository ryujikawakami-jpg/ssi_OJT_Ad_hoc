import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloud Run 用。server.js と必要な依存だけを .next/standalone に書き出す
  output: "standalone",
};

export default nextConfig;
