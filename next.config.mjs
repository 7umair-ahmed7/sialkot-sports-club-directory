import fs from "node:fs";
import path from "node:path";

// Allow local .env / .env.local to override placeholder YOUR_* values injected by the host runtime.
for (const envFile of [".env", ".env.local"]) {
  const fullPath = path.join(process.cwd(), envFile);
  if (!fs.existsSync(fullPath)) continue;
  for (const line of fs.readFileSync(fullPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const match = trimmed.match(/^([A-Z0-9_]+)=(.*)$/);
    if (!match) continue;
    const [, key, rawVal] = match;
    const val = rawVal.replace(/^["']|["']$/g, "");
    const current = process.env[key] || "";
    if (
      !current ||
      current.includes("YOUR_PROJECT_REF") ||
      current.includes("YOUR_PASSWORD") ||
      current.includes("YOUR_SUPABASE_")
    ) {
      process.env[key] = val;
    }
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
