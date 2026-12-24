import type { NextConfig } from "next";

const EZYBRAND_HOST = "brand.ezyops.co.kr";
const isProduction = process.env.VERCEL_ENV === "production";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: {
    // 이지브랜드 lives under /brand. On its own domain the rewrites below drop
    // that prefix; previews and localhost have no such domain and keep it.
    NEXT_PUBLIC_EZYBRAND_BASE: isProduction ? "" : "/brand",
  },
  async redirects() {
    if (!isProduction) return [];
    return [
      {
        source: "/brand/:path*",
        destination: `https://${EZYBRAND_HOST}/:path*`,
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "host", value: EZYBRAND_HOST }],
          destination: "/brand",
        },
        {
          // beforeFiles rules chain, so the result of the rule above ("/brand")
          // has to be left alone here.
          source: "/:path((?!brand$|_next/|_vercel/|api/|images/).+)",
          has: [{ type: "host", value: EZYBRAND_HOST }],
          destination: "/brand/:path",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
