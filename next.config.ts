import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    // `npm run deploy` wipes .next/cache before every deploy, so the Turbopack build cache
    // is never reused; and Firebase copies all of .next into the SSR function, so writing
    // it would only add ~50 MB to every upload.
    turbopackFileSystemCacheForBuild: false,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      }
    ]
  }
};

export default nextConfig;
