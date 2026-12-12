import { createServer } from "node:http";
import { existsSync, statSync, createReadStream } from "node:fs";
import { join, normalize, extname, resolve } from "node:path";

const root = resolve("out");
const host = process.env.HOSTNAME || "127.0.0.1";
const port = Number(process.env.PORT || 3000);
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

if (!existsSync(root)) {
  console.error("Missing out/. Run npm run build before npm start.");
  process.exit(1);
}

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const relative = decoded.replace(/^\/+/, "");
  const candidate = normalize(join(root, relative));
  return candidate === root || candidate.startsWith(`${root}/`) ? candidate : null;
}

const server = createServer((request, response) => {
  try {
    const requested = safePath(request.url || "/");
    if (!requested) {
      response.writeHead(403).end("Forbidden");
      return;
    }

    let file = requested;
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    if (!existsSync(file) && !extname(file)) file = join(file, "index.html");

    if (!existsSync(file) || !statSync(file).isFile()) {
      file = join(root, "404.html");
      response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      createReadStream(file).pipe(response);
      return;
    }

    response.writeHead(200, {
      "Cache-Control": file.endsWith(".html") ? "no-cache" : "public, max-age=31536000, immutable",
      "Content-Type": mimeTypes[extname(file).toLowerCase()] || "application/octet-stream",
    });
    createReadStream(file).pipe(response);
  } catch (error) {
    response.writeHead(400).end(error instanceof URIError ? "Bad request" : "Internal server error");
  }
});

server.listen(port, host, () => {
  console.log(`Static export ready at http://${host}:${port}`);
});

process.on("SIGINT", () => server.close(() => process.exit(0)));
process.on("SIGTERM", () => server.close(() => process.exit(0)));
