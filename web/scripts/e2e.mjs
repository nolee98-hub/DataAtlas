import { spawnSync } from "node:child_process";
import path from "node:path";

const browsers = path.join(process.cwd(), ".playwright-browsers");
const env = { ...process.env, PLAYWRIGHT_BROWSERS_PATH: browsers };

function run(args) {
  const result = spawnSync("npx", args, {
    stdio: "inherit",
    env,
    shell: true,
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run(["playwright", "install", "chromium"]);
run(["playwright", "test"]);
