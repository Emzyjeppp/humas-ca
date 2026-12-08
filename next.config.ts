import type { NextConfig } from "next";

const isGithubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isGithubActions ? "/humas-ca" : "",
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ["172.20.10.3"],
};

export default nextConfig;
