import { existsSync, readdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const root = resolve("out");
const base = process.env.RUNTIME_BASE_URL || "http://127.0.0.1:3000";
if (!existsSync(root)) { console.error("Missing out/. Run npm run build first."); process.exit(2); }
function walk(dir, routes = []) { for (const entry of readdirSync(dir, { withFileTypes: true })) { const full = join(dir, entry.name); if (entry.isDirectory()) walk(full, routes); else if (entry.name === "index.html") { const rel = relative(root, dir).split("\\").join("/"); routes.push(`/${rel === "." ? "" : rel}/`.replace("//", "/")); } } return routes; }
const routes = [...new Set(walk(root))];
const failures = [];
for (const route of routes) { try { const response = await fetch(`${base}${route}`); if (response.status < 200 || response.status >= 400) failures.push({ route, status: response.status }); } catch (error) { failures.push({ route, status: 0, error: String(error) }); } }
const result = { base, checked: routes.length, failures, status: failures.length ? "FAIL" : "PASS" };
console.log(JSON.stringify(result, null, 2));
if (failures.length) process.exitCode = 1;
