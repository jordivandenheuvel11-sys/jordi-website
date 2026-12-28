import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  ...(process.env.STATIC_EXPORT === "1" ? { output: "export" as const } : {}),
};

export default nextConfig;
