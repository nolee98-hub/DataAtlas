import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep PGlite / Postgres drivers outside the bundler (WASM + native FS).
  serverExternalPackages: [
    "@electric-sql/pglite",
    "postgres",
    "drizzle-orm",
  ],
  allowedDevOrigins: ["127.0.0.1", "localhost"],
};

export default nextConfig;
