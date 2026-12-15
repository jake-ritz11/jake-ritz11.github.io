import type { NextConfig } from "next";

const config: NextConfig = {
  // A static site for GitHub Pages: every page is prerendered to out/.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
