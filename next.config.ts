import type { NextConfig } from "next";

// GitHub Pages serves a project site under /<repo-name>. The Pages workflow sets
// BASE_PATH to that; locally it is empty so the site runs at the root.
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
