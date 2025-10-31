import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "syhzhuelbxgnhopnwjgc.supabase.co",
        pathname: "/storage/v1/object/public/media/**",
      },
    ],
  },
  /* config options here */
};

export default nextConfig;
