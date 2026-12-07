import { spawn } from "node:child_process";
import { createReadStream, existsSync, statSync } from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

const tscBin = path.join(rootDir, "node_modules", "typescript", "bin", "tsc");
const tscProc = spawn(
  process.execPath,
  [tscBin, "--watch", "--preserveWatchOutput"],
  { cwd: rootDir, stdio: "inherit" }
);

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || "/", "http://127.0.0.1");
  let relPath = decodeURIComponent(reqUrl.pathname);
  if (relPath === "/") relPath = "/index.html";

  const safePath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, "");
  let filePath = path.join(rootDir, safePath);

  if (!filePath.startsWith(rootDir)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  if (existsSync(filePath) && statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  }

  if (!existsSync(filePath)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not Found");
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
    "Cache-Control": "no-cache",
  });
  createReadStream(filePath).pipe(res);
});

function listenWithFallback(port) {
  server.once("error", (err) => {
    if (err && err.code === "EADDRINUSE" && port < 3020) {
      listenWithFallback(port + 1);
      return;
    }
    console.error("Dev server error:", err);
    process.exit(1);
  });

  server.listen(port, "127.0.0.1", () => {
    console.log(`\nPortfolio dev server running at http://127.0.0.1:${port}/`);
    console.log(`Themes: http://127.0.0.1:${port}/?theme=dark | http://127.0.0.1:${port}/?theme=light\n`);
  });
}

listenWithFallback(Number(process.env.PORT) || 3000);

function shutdown() {
  server.close();
  tscProc.kill();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
