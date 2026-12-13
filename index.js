const http = require('node:http');

const port = Number.parseInt(process.env.PORT ?? '3000', 10);
const host = process.env.HOST ?? '127.0.0.1';

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
  });
  response.end(JSON.stringify(data));
}

function handleRequest(request, response) {
  let url;

  try {
    url = new URL(request.url ?? '/', 'http://localhost');
  } catch {
    sendJson(response, 400, { error: 'Invalid request URL' });
    return;
  }

  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    sendJson(response, 405, { error: 'Method not allowed' });
    return;
  }

  if (url.pathname === '/') {
    response.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
    });
    response.end(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#111827">
    <title>Isaiah</title>
    <style>
      :root { color-scheme: dark; font-family: system-ui, sans-serif; }
      body {
        align-items: center;
        background: radial-gradient(ellipse at top, #26355a, #111827 65%);
        color: #f9fafb;
        display: flex;
        justify-content: center;
        margin: 0;
        min-height: 100vh;
        padding: 1.5rem;
      }
      main { max-width: 38rem; }
      h1 { font-size: clamp(3rem, 12vw, 6rem); letter-spacing: -0.07em; margin: 0; }
      p { color: #cbd5e1; font-size: 1.1rem; line-height: 1.7; }
      a { color: #93c5fd; }
      a:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
    </style>
  </head>
  <body>
    <main>
      <h1>Isaiah</h1>
      <p>A simple web server with a small JSON API.</p>
      <p>Check the service status at <a href="/api/health">/api/health</a>.</p>
    </main>
  </body>
</html>`);
    return;
  }

  if (url.pathname === '/api') {
    sendJson(response, 200, {
      name: 'Isaiah',
      endpoints: ['/api/health', '/api/greeting?name=Isaiah'],
    });
    return;
  }

  if (url.pathname === '/api/health') {
    sendJson(response, 200, { status: 'ok' });
    return;
  }

  if (url.pathname === '/api/greeting') {
    const name = url.searchParams.get('name')?.trim() || 'there';
    sendJson(response, 200, { message: `Hello, ${name}!` });
    return;
  }

  sendJson(response, 404, { error: 'Not found' });
}

function createServer() {
  return http.createServer(handleRequest);
}

if (require.main === module) {
  createServer().listen(port, host, () => {
    console.log(`Isaiah is listening at http://${host}:${port}`);
  });
}

module.exports = { createServer };
