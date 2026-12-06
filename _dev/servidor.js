/* Servidor local de CENIZA con recarga automática.
   Solo para ver la página mientras se desarrolla. No se sube a la web. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT) || 5500;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.avif': 'image/avif'
};
const RELOAD = '<script>(function(){var s=new EventSource("/__recarga");' +
  's.onmessage=function(){location.reload()};})();</script>';

const clients = new Set();

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (url === '/__recarga') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    res.write('retry: 1000\n\n');
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }
  let file = path.join(ROOT, url);
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  if (url.endsWith('/')) file = path.join(file, 'index.html');
  fs.stat(file, (e, st) => {
    // El navegador guarda los archivos y solo pregunta si cambiaron (respuesta 304 = usa tu copia)
    if (!e && st.isFile()) {
      const mod = st.mtime.toUTCString();
      if (req.headers['if-modified-since'] === mod) { res.writeHead(304, { 'Last-Modified': mod, 'Cache-Control': 'no-cache' }); return res.end(); }
      res.setHeader('Last-Modified', mod);
    }
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end('<h1>404</h1><p>No existe: ' + url + '</p>' + RELOAD);
    }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    if (ext === '.html') {
      const html = data.toString('utf8');
      return res.end(html.includes('</body>') ? html.replace('</body>', RELOAD + '</body>') : html + RELOAD);
    }
    res.end(data);
  });
  });
});

let timer;
fs.watch(ROOT, { recursive: true }, (evt, name) => {
  if (!name || name.startsWith('_dev') || name.startsWith('.')) return;
  clearTimeout(timer);
  timer = setTimeout(() => {
    console.log('  Cambio en ' + name + ', recargando...');
    clients.forEach((c) => c.write('data: recarga\n\n'));
  }, 150);
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.log('\n  El servidor ya estaba abierto. Abriendo el navegador...');
    exec('start "" "http://localhost:' + PORT + '"');
    setTimeout(() => process.exit(0), 1500);
  } else { throw e; }
});

server.listen(PORT, () => {
  const url = 'http://localhost:' + PORT;
  console.log('\n  CENIZA funcionando en ' + url);
  console.log('  La pagina se recarga sola cuando guardas un archivo.');
  console.log('  Para apagarlo, cierra esta ventana.\n');
  exec('start "" "' + url + '"');
});
