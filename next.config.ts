import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // "/" locale redirect is handled in middleware.ts (language detection)
      { source: "/resume", destination: "/en/resume", permanent: false },
      { source: "/blog", destination: "/en/blog", permanent: false },
      { source: "/blog/:slug", destination: "/en/blog/:slug", permanent: false },
      { source: "/projects", destination: "/en/projects", permanent: false },
      { source: "/projects/:slug", destination: "/en/projects/:slug", permanent: false },
    ];
  },
  async rewrites() {
    return [
      { source: "/en", destination: "/" },
      { source: "/en/:path*", destination: "/:path*" },
    ];
  },
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],
  images: {
    localPatterns: [
      {
        pathname: "/projects/covers/**",
      },
      {
        pathname: "/blog/**",
      },
      {
        pathname: "/profile.jpg",
      },
    ],
  },
};

const withMDX = createMDX({
  // Add markdown plugins here, as desired
});

export default withMDX(nextConfig);
