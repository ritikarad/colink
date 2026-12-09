// Runs Vitest with an uppercase Windows drive letter. A lowercase "c:\" (VS Code terminals,
// Git Bash) makes Vitest load two copies of itself: "failed to find the current suite".
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const upperDrive = (path) =>
  process.platform === "win32" ? path.replace(/^[a-z]:/, (drive) => drive.toUpperCase()) : path;

const cwd = upperDrive(process.cwd());
const cli = upperDrive(
  fileURLToPath(new URL("../node_modules/vitest/vitest.mjs", import.meta.url)),
);
const result = spawnSync(process.execPath, [cli, ...process.argv.slice(2)], {
  cwd,
  stdio: "inherit",
});
process.exit(result.status ?? 1);
