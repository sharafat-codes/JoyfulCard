import type { NextConfig } from "next";

// Baseline security headers on every route.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  // HTTPS only, remembered for a year. No includeSubDomains: other
  // subdomains (mail, panels) are not known to serve HTTPS.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

const nextConfig: NextConfig = {
  // Hostinger builds on a shared machine with dozens of CPUs but a low cap on
  // processes and threads per account. Left alone, Next starts one build
  // worker per CPU (63 there) and each spawns its own native threads, which
  // hits the cap ("OS can't spawn worker thread", os error 11). Two workers
  // build reliably; the build is a little slower, never failed.
  experimental: { cpus: 2 },
  // One host only. www served a full duplicate of the site and Google had
  // started indexing www URLs; send them to the apex, path and query kept.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.invitifycard.com" }],
        destination: "https://invitifycard.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
