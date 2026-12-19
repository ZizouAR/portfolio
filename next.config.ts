import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Image Docker : le build produit un serveur autonome (.next/standalone), sans node_modules complet. */
  output: "standalone",
};

export default nextConfig;
