import { spawnSync } from "node:child_process";

const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const run = (args) => {
  const result = spawnSync(npm, args, {
    stdio: "inherit",
    env: process.env,
    shell: process.platform === "win32",
  });

  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
};

// Apply schema changes only for production deploys. Preview deploys may not
// have production credentials and must never migrate the live database.
if (process.env.VERCEL === "1" && process.env.VERCEL_ENV === "production") {
  run(["run", "db:migrate"]);
}

run(["run", "build"]);
