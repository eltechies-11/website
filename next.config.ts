import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin Turbopack root to this project (avoids ESM __dirname issues in next.config).
  turbopack: {
    root: process.cwd(),
  },
  // Allow public preview tunnels to load the Next.js dev client
  allowedDevOrigins: [
    "*.trycloudflare.com",
    "*.loca.lt",
    "eltechies.loca.lt",
    "eltechies-share.loca.lt",
  ],
};

export default nextConfig;
