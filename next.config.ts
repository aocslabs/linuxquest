import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  async redirects() {
    return [
      { source: "/index", destination: "/", permanent: true },
      // Sejak open source tidak ada akun lagi.
      ...["/login", "/register"].map((source) => ({ source, destination: "/#pasang", permanent: true })),
    ];
  },
  // Materi misi ditulis dalam mdx.
  pageExtensions: ["ts", "tsx", "js", "jsx", "mdx"],
};

// Turbopack (Next 16 default) needs plugins as string tuples, not imported functions
const withMDX = createMDX({
  options: {
    remarkPlugins: [["remark-gfm", {}]],
    rehypePlugins: [["rehype-highlight", {}]],
  },
});

export default withMDX(nextConfig);
