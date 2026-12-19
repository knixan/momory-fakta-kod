import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statisk export: `npm run build` skapar mappen out/ som Cloudflare
  // serverar som vanliga filer. Inga serverfunktioner behövs.
  output: "export",
  // next/image kan inte optimera bilder utan en server.
  images: { unoptimized: true },
};

export default nextConfig;
