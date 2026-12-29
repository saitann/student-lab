// Local classroom server. No database or external services.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const products = require('./products');
const { quote } = require('./quote');
const files = new Map([['/', 'index.html'], ['/app.js', 'app.js'], ['/style.css', 'style.css']]);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
function createServer() {
  return http.createServer(async (req, res) => {
    function json(status, object) {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(object));
    }
    if (req.method === 'GET' && req.url === '/api/products') return json(200, products);
    if (req.method === 'POST' && req.url === '/api/quote') {
      try {
        let body = '';
        req.setEncoding('utf8');
        for await (const part of req) {
          body += part;
          if (body.length > 8192) return json(413, { error: 'Cart too large' });
        }
        return json(200, quote(JSON.parse(body)));
      } catch (error) {
        if (error instanceof SyntaxError) return json(400, { error: 'Invalid JSON' });
        if (error instanceof RangeError) return json(400, { error: error.message });
        return json(500, { error: 'Cannot calculate the quote' });
      }
    }
    if (req.method === 'GET' && files.has(req.url)) {
      const file = files.get(req.url);
      res.writeHead(200, { 'Content-Type': types[path.extname(file)] + '; charset=utf-8',
        'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store',
        'Content-Security-Policy': "default-src 'self'; object-src 'none'; base-uri 'none'" });
      return res.end(fs.readFileSync(path.join(__dirname, 'public', file)));
    }
    json(404, { error: 'Unknown route' });
  });
}
module.exports = { createServer };
if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  createServer().listen(port, '127.0.0.1', () => console.log('Open http://127.0.0.1:' + port));
}
