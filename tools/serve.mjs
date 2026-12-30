import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || 'dist');
const port = Number(process.env.EBC_PREVIEW_PORT || 4173);
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

// Apply the global Netlify security rules in preview, leaving asset caching to production.
const headerFile = path.join(root, '_headers');
const globalHeaders = fs.existsSync(headerFile)
  ? fs.readFileSync(headerFile, 'utf8').split(/\r?\n\r?\n/)[0].split(/\r?\n/).slice(1)
  : [];
http.createServer((request, response) => {
  for (const line of globalHeaders) {
    const i = line.indexOf(':');
    if (i > 0) response.setHeader(line.slice(0, i).trim(), line.slice(i + 1).trim());
  }
  const pathname = decodeURIComponent(new URL(request.url, `http://${request.headers.host}`).pathname);
  const requested = pathname === '/' ? '/index.html' : pathname;
  const file = path.resolve(root, `.${requested}`);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    response.end('Not found');
    return;
  }
  response.writeHead(200, { 'content-type': mime[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(response);
}).listen(port, '127.0.0.1', () => {
  console.log(`EBC Tech preview: http://127.0.0.1:${port}`);
});
