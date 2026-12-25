import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";

const hash = createHash("sha256");
for (const file of readdirSync("public/art").sort()) hash.update(file).update(readFileSync(`public/art/${file}`));

const keep = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: { NEXT_PUBLIC_ART_VERSION: hash.digest("hex").slice(0, 8) },

  // Art addresses carry a version and fonts never change, so keep both for a year.
  async headers() {
    return [
      { source: "/art/:file*", headers: keep },
      { source: "/fonts/:file*", headers: keep },
    ];
  },

  // The old site had separate pages. Keep their links working.
  async redirects() {
    return [
      ["/about", "/#about"],
      ["/projects", "/#work"],
      ["/services", "/#work"],
      ["/contact", "/#contact"],
      ["/terminal", "/"],
    ].map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};

export default nextConfig;
