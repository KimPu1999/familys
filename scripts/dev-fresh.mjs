import { spawn } from "node:child_process";
import { existsSync, rmSync as removeDirectory } from "node:fs";
import { resolve } from "node:path";

const nextDir = resolve(".next");
if (existsSync(nextDir)) removeDirectory(nextDir, { recursive: true, force: true });
const nextBin = resolve("node_modules/next/dist/bin/next");
const child = spawn(process.execPath, [nextBin, "dev", ...process.argv.slice(2)], { stdio: "inherit", env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" } });
child.on("exit", (code, signal) => { if (signal) process.kill(process.pid, signal); else process.exit(code ?? 1); });
