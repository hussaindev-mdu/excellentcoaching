import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";

const root = resolve("build/client");
const base = process.env.BASE_PATH || "/";
const port = Number(process.env.PORT || 4173);
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".xml": "application/xml", ".txt": "text/plain", ".webp": "image/webp", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".mp4": "video/mp4", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".data": "text/x-script",
};

createServer((request, response) => {
  const url = new URL(request.url, "http://localhost");
  let pathname;
  try { pathname = decodeURIComponent(url.pathname); }
  catch { response.writeHead(400).end(); return; }
  if (!pathname.startsWith(base)) { response.writeHead(404).end(); return; }
  let file = resolve(root, pathname.slice(base.length));
  if (file !== root && !file.startsWith(root + sep)) { response.writeHead(404).end(); return; }
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!url.pathname.endsWith("/")) {
      response.writeHead(308, { Location: url.pathname + "/" + url.search }).end();
      return;
    }
    file = resolve(file, "index.html");
  }
  const found = existsSync(file) && statSync(file).isFile();
  if (!found) file = resolve(root, "404.html");
  const size = statSync(file).size;
  const headers = { "Content-Type": types[extname(file)] || "application/octet-stream", "Content-Length": size };
  const range = found && extname(file) === ".mp4" && /^bytes=(\d+)-(\d*)$/.exec(request.headers.range || "");
  if (range) {
    const start = Number(range[1]);
    const end = range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start > end || start >= size) { response.writeHead(416, { "Content-Range": `bytes */${size}` }).end(); return; }
    response.writeHead(206, { ...headers, "Accept-Ranges": "bytes", "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": end - start + 1 });
    if (request.method === "HEAD") response.end();
    else createReadStream(file, { start, end }).pipe(response);
    return;
  }
  response.writeHead(found ? 200 : 404, headers);
  if (request.method === "HEAD") response.end();
  else createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1", () => console.log(`Preview at http://127.0.0.1:${port}${base}`));
