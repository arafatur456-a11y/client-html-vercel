import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/", destination: "/ar", permanent: false },
      // Layout pages moved under their project: /projects/model-a -> /projects/shatt/model-a
      { source: "/:lang(ar|en)/projects/:layout(model-[a-g]|roof-[1-4])", destination: "/:lang/projects/shatt/:layout", permanent: true },
      // "Models" was renamed "Projects".
      { source: "/:lang(ar|en)/models", destination: "/:lang/projects", permanent: true },
      { source: "/:lang(ar|en)/models/:path+", destination: "/:lang/projects/shatt/:path+", permanent: true },
      // The standalone units page was folded into the Units tab of the Shatt page.
      { source: "/:lang(ar|en)/units", destination: "/:lang/projects/shatt?view=units#list", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // Images, icons and videos are versioned by filename; cache them aggressively on Vercel's CDN.
        source: "/:dir(images|videos)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
