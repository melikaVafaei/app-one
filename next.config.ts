import type { NextConfig } from "next";
import { withMz } from "@mz/core/next";

const nextConfig: NextConfig = {
  // basePath: all routes of this app live under /app-one
  basePath: "/app-one",
  // assetPrefix: static assets (css/js) also served from /app-one/...
  assetPrefix: "/app-one",

  // shared packages (in the separate shared repo) must be transpiled
  transpilePackages: ["@mz/core", "@mz/ui-shared"],

  // ui-shared uses react-query; because it sits outside node_modules,
  // alias the name to this app's installed copy so it resolves.
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@tanstack/react-query": require.resolve("@tanstack/react-query"),
    };
    return config;
  },

  // standalone output for container/self-run deploy
  output: "standalone",
};

export default withMz(nextConfig);
