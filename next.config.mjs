/** @type {import('next').NextConfig} */
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));

// The same codebase produces two builds:
//  - Vercel (default): full Next.js server, API routes enabled.
//  - GitHub Pages (NEXT_OUTPUT=export): static export into ./out.
const isStaticExport = process.env.NEXT_OUTPUT === "export";

// GitHub Pages serves project sites from /<repo-name>, so the workflow
// injects NEXT_PUBLIC_BASE_PATH=/leen-portfolio for that build only.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  ...(isStaticExport ? { output: "export" } : {}),
  ...(basePath ? { basePath } : {}),
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: { root: projectRoot },
};

export default nextConfig;
