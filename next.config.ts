import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Prayer and Contact pages were folded into About (#prayer) and Get involved (#contact).
  async redirects() {
    return [
      { source: "/prayer", destination: "/about#prayer", permanent: false },
      { source: "/contact", destination: "/get-involved#contact", permanent: false },
    ];
  },
  async headers() {
    const csp = "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self' 'unsafe-inline'" +
      (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "") +
      "; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob:; connect-src 'self'; media-src 'self' blob: https://cdn.islamic.network; frame-src 'self'";
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
      {
        // The committee portal embeds this authenticated poster on the same site.
        source: "/automation/poster",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: csp.replace("frame-ancestors 'none'", "frame-ancestors 'self'") },
        ],
      },
    ];
  },
};

export default nextConfig;
