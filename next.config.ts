import type { NextConfig } from "next";
import { legacyRedirects } from "./src/content/legacy-redirects";
import { qrRedirects } from "./src/content/qr-redirects";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Hostinger : les processus enfants de Turbopack (PostCSS) ne démarrent plus.
  experimental: { turbopackPluginRuntimeStrategy: "workerThreads" },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  async redirects() {
    return [...legacyRedirects, ...qrRedirects];
  },
};

export default nextConfig;
