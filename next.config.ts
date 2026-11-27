import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "frame-ancestors 'self'",
      "object-src 'none'",
      "form-action 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://invitejs.trustpilot.com https://widget.trustpilot.com https://*.trustpilot.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data: https://fonts.gstatic.com",
      "connect-src 'self' https://*.trustpilot.com https://calendly.com https://wa.me",
      "frame-src 'self' https://widget.trustpilot.com https://*.trustpilot.com https://calendly.com",
      "upgrade-insecure-requests",
    ].join("; "),
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1600, 1920],
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512],
    qualities: [60, 72, 75],
    minimumCacheTTL: 86400,
  },
  async redirects() {
    return [
      { source: "/services/ai-search-optimization", destination: "/services/search-growth-ai-visibility", permanent: true },
      { source: "/services/seo-growth-engine", destination: "/services/search-growth-ai-visibility", permanent: true },
      { source: "/services/web-automation-system", destination: "/services/ai-automation-integrations", permanent: true },
      { source: "/services/data-automation", destination: "/services/ai-automation-integrations", permanent: true },
      { source: "/services/ui-ux-design", destination: "/services/web-design-development", permanent: true },
      { source: "/services/sales-business-development", destination: "/services/conversion-growth-strategy", permanent: true },
      { source: "/tools/sxo-master", destination: "/resources/tools/sxo-master", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
