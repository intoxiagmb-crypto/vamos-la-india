import type { NextConfig } from "next";

// A production deployment must explicitly choose its canonical origin and indexing policy.
if (process.env.VERCEL_ENV === "production") {
  const origin = process.env.NEXT_PUBLIC_SITE_URL;
  if (!origin || !origin.startsWith("https://") || !["true", "false"].includes(process.env.SEO_INDEXABLE || "")) {
    throw new Error("Set NEXT_PUBLIC_SITE_URL to the public HTTPS origin and explicitly set SEO_INDEXABLE=true or false before a production deployment.");
  }
}

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "http", hostname: "localhost" },
      { protocol: "http", hostname: "127.0.0.1" },
    ],
  },
};

export default nextConfig;
