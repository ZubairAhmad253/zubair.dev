import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  images: {
    // Serve AVIF where supported, WebP otherwise
    formats: ["image/avif", "image/webp"],
  },
  // Case studies that were replaced by real projects
  async redirects() {
    return ["premium-portfolio-experience", "saas-landing-page-ui", "business-website-redesign"].map((slug) => ({
      source: `/case-studies/${slug}`,
      destination: "/projects#case-studies",
      permanent: true,
    }));
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
