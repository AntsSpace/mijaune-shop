// `npm run build`. On Cloudflare's builders (WORKERS_CI is set) it runs the
// OpenNext build, which calls `next build` itself (open-next.config.ts).
// Everywhere else (Vercel, a laptop) it is the usual build.
import { execSync } from "node:child_process";

const command = process.env.WORKERS_CI ? "npx opennextjs-cloudflare build" : process.env.CF_NEXT_BUILD || "npx next build";
execSync(command, { stdio: "inherit" });
