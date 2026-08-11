import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Static export: `npm run build` emits plain HTML/CSS/JS into `out/`,
   * so the site drops onto any host with no Node runtime — same deployment
   * story as the original static build.
   */
  output: "export",

  // A static export has no image optimisation server.
  images: { unoptimized: true },

  // Emit /products/index.html rather than /products.html.
  trailingSlash: true,

  productionBrowserSourceMaps: false,
};

export default nextConfig;
