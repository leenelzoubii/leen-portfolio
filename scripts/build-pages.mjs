import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, renameSync, rmSync } from "node:fs";
import path from "node:path";

/**
 * Builds the static GitHub Pages mirror.
 *
 * Static export cannot contain server-only routes, so `app/api` and `app/admin`
 * are moved aside for the duration of the build and restored afterwards.
 */
const root = process.cwd();
const stash = path.join(root, ".pages-stash");
const moved = ["app/api", "app/admin"].map((relative) => ({
  from: path.join(root, relative),
  to: path.join(stash, relative),
}));

function restore() {
  for (const { from, to } of moved) {
    if (existsSync(to)) {
      mkdirSync(path.dirname(from), { recursive: true });
      renameSync(to, from);
    }
  }
  rmSync(stash, { recursive: true, force: true });
}

rmSync(stash, { recursive: true, force: true });

for (const { from, to } of moved) {
  if (existsSync(from)) {
    mkdirSync(path.dirname(to), { recursive: true });
    renameSync(from, to);
  }
}

try {
  const nextBin = path.join(root, "node_modules", "next", "dist", "bin", "next");
  const result = spawnSync(process.execPath, [nextBin, "build"], {
    stdio: "inherit",
    env: { ...process.env, NEXT_OUTPUT: "export" },
  });
  if (result.status !== 0) process.exitCode = result.status ?? 1;
} finally {
  restore();
}
