import { spawnSync } from "node:child_process";

/**
 * Cross-platform static export build: sets STATIC_EXPORT=1 then runs `next build`.
 * Output goes to ./out (used by the GitHub Pages workflow).
 */
const env = { ...process.env, STATIC_EXPORT: "1" };
const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const result = spawnSync(npx, ["next", "build"], { stdio: "inherit", env });
process.exit(result.status ?? 1);
