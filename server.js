const http = require('http');
const fs = require('fs');
const path = require('path');

// Nur index.html wird ausgeliefert. .env und server.js sind von aussen nicht erreichbar.
const page = fs.readFileSync(path.join(__dirname, 'index.html'));
const port = process.env.PORT || 3000;

http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url !== '/' && url !== '/index.html') {
    res.writeHead(404);
    return res.end('Nicht gefunden');
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
  res.end(page);
}).listen(port, () => console.log('Klotzwelt läuft auf Port ' + port));
