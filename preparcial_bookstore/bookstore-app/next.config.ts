// bookstore-app/next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "static1.mujerhoy.com", pathname: "/**" },
      { protocol: "https", hostname: "imagessl.casadellibro.com", pathname: "/**" },
      { protocol: "https", hostname: "images1.casadellibro.com", pathname: "/**" },
      { protocol: "https", hostname: "trabalibros.com", pathname: "/**" },
      { protocol: "https", hostname: "upload.wikimedia.org", pathname: "/**" },
      { protocol: "https", hostname: "cdn-icons-png.flaticon.com", pathname: "/**" },
      { protocol: "https", hostname: "lh3.googleusercontent.com", pathname: "/**" },
    ],
  },
};
export default nextConfig;
