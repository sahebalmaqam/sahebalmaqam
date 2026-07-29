import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-XSS-Protection", value: "0" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Download-Options", value: "noopen" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV !== "production" ? " 'unsafe-eval'" : ""}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data: https://fonts.gstatic.com",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  serverExternalPackages: ["@prisma/client", "prisma"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "h.top4top.io" },
      { protocol: "https", hostname: "f.top4top.io" },
      { protocol: "https", hostname: "g.top4top.io" },
      { protocol: "https", hostname: "i.top4top.io" },
      { protocol: "https", hostname: "j.top4top.io" },
      { protocol: "https", hostname: "c.top4top.io" },
      { protocol: "https", hostname: "e.top4top.io" },
      { protocol: "https", hostname: "b.top4top.io" },
    ],
  },
  async rewrites() {
    const sections = [
      'basir', 'alabraj', 'altarot', 'tafsiralahlam', 'qiraatalkaf',
      'qiraatalfanjan', 'wheel', 'treasure', 'sodfa', 'numerology',
      'chakras', 'intentions', 'shadowwork', 'akashic', 'humandesign',
      'energycleansing', 'aurareading', 'astral', 'soundhealing', 'abjad',
      'fengshui', 'medicalastrology', 'cosmicnumbers', 'cosmicpulses',
      'spiritualseasons', 'energygates', 'cosmicmessages', 'shadowplanets',
      'soulreversals', 'humanspectrum', 'karma', 'quantum', 'bioenergy',
      'dimensions', 'cosmicmemory', 'geneticpatterns', 'emcolors',
      'electional', 'astrocontracts', 'watermemory', 'energycalendar',
      'nameselection', 'energyhealing', 'sacredgeometry', 'cosmicreflections',
      'weddingcalendar', 'astralbody', 'timegates', 'wombsounds',
      'energyweights', 'openendings', 'doorofreturn', 'dashboard',
    ];
    return sections.map((p) => ({ source: `/${p}`, destination: '/' }));
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [...securityHeaders],
      },
      {
        source: "/api/(.*)",
        headers: [
          ...securityHeaders,
          { key: "Cache-Control", value: "no-store, no-cache, must-revalidate" },
        ],
      },
      {
        source: "/(.*)\\.(jpg|jpeg|png|gif|ico|svg|webp|avif|woff|woff2|ttf|eot)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
