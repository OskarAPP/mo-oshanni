import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.0.237"],
  images: {
    /* ── Remote domains ─────────────────────────────────────────────────
     * Current mock data uses Unsplash. When the Laravel API is live,
     * add its CDN hostname here (e.g. "cdn.lazitosboutique.com").
     * ---------------------------------------------------------------- */
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],

    /* ── Format priority ────────────────────────────────────────────────
     * AVIF is ~20% smaller than WebP at equal quality. Next.js will
     * negotiate via the Accept header and fall back automatically.
     * ---------------------------------------------------------------- */
    formats: ["image/avif", "image/webp"],

    /* ── Allowed qualities (required in Next.js 16) ─────────────────── */
    qualities: [50, 75, 90],

    /* ── Breakpoints tuned for mobile-first boutique layout ─────────── 
     * deviceSizes  → full-width hero, gallery, product detail images.
     * imageSizes   → thumbnails (cart 80px, category 96px, gallery 80px).
     * ---------------------------------------------------------------- */
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [48, 80, 96, 128, 256, 384],
  },
};

export default nextConfig;

