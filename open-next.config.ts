import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Cloudflare Workers through OpenNext (moved from Vercel, Dec 2026).
// `npm run build` hands over to OpenNext on Cloudflare's builders
// (scripts/cf-build.mjs), so OpenNext must not call it back.
export default { ...defineCloudflareConfig(), buildCommand: "npx next build" };
