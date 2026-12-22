import type { NextConfig } from "next";

const PRIVATE_SOURCES = [
  "/admin/:path*",
  "/client/:path*",
  "/lawyer/:path*",
  "/auth/:path*",
  "/chat/:path*",
  "/profile/:path*",
  "/settings/:path*",
  "/payment-success",
  "/payment-cancel",
  "/payment-failed",
  "/blogs/write",
  "/beta",
  "/request-beta",
  "/coming-soon-example",
  "/under-maintenance",
  "/lawyers/:username/book",
];

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "*.r2.dev" },
      { protocol: "https", hostname: "assets.aceternity.com" },
      { protocol: "https", hostname: "qanoonmate.com" },
      { protocol: "https", hostname: "randomuser.me" },
      { protocol: "https", hostname: "encrypted-tbn0.gstatic.com" },
      { protocol: "https", hostname: "courtingthelaw.com" },
      { protocol: "https", hostname: "**" },
    ],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60,
  },

  // SEO and Performance optimizations
  poweredByHeader: false,
  compress: true,

  // Enable experimental features for better SEO
  experimental: { optimizePackageImports: ["lucide-react"] },

  // Headers for better SEO and security
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "origin-when-cross-origin" },
        ],
      },
      ...PRIVATE_SOURCES.map((source) => ({ source, headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] })),
      { source: "/sitemap.xml", headers: [{ key: "Cache-Control", value: "public, max-age=3600, s-maxage=3600" }] },
      { source: "/robots.txt", headers: [{ key: "Cache-Control", value: "public, max-age=86400, s-maxage=86400" }] },
    ];
  },

  // Redirects for SEO (add common redirects here)
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/knowledgebase", destination: "/acts", permanent: true },
      { source: "/knowledgebase/acts", destination: "/acts", permanent: true },
      { source: "/knowledgebase/guides", destination: "/guides", permanent: true },
      { source: "/knowledgebase/drafts", destination: "/templates", permanent: true },
      { source: "/knowledgebase/case-laws", destination: "/case-laws", permanent: true },
      { source: "/knowledgebase/dictionary", destination: "/legal-dictionary", permanent: true },
      { source: "/knowledgebase/faqs", destination: "/", permanent: true },
      { source: "/knowledgebase/forums", destination: "/", permanent: true },
      { source: "/knowledgebase/:path+", destination: "/acts", permanent: true },
      { source: "/acts/:act/:section", destination: "/acts/:act", permanent: false },
      { source: "/faq", destination: "/", permanent: true },
      { source: "/contacts", destination: "/contact", permanent: true },
      { source: "/support", destination: "/contact", permanent: true },
      { source: "/info/privacy-policy", destination: "/privacy-policy", permanent: true },
      { source: "/info/terms-of-services", destination: "/terms-of-services", permanent: true },
    ];
  },
};

export default nextConfig;
