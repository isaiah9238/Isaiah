const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const { createServer } = require('./index');

const server = createServer();
let baseUrl;

before(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test('serves the Isaiah landing page', async () => {
  const response = await fetch(baseUrl);

  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /text\/html/);
  assert.match(await response.text(), /<h1>Isaiah<\/h1>/);
});

test('returns API information and health status', async () => {
  const apiResponse = await fetch(`${baseUrl}/api`);
  assert.equal(apiResponse.status, 200);
  assert.deepEqual(await apiResponse.json(), {
    name: 'Isaiah',
    endpoints: ['/api/health', '/api/greeting?name=Isaiah'],
  });

  const healthResponse = await fetch(`${baseUrl}/api/health`);
  assert.equal(healthResponse.status, 200);
  assert.deepEqual(await healthResponse.json(), { status: 'ok' });
});

test('returns a greeting using the optional name parameter', async () => {
  const response = await fetch(`${baseUrl}/api/greeting?name=Ada`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { message: 'Hello, Ada!' });
});

test('returns clear errors for unknown paths and unsupported methods', async () => {
  const notFound = await fetch(`${baseUrl}/unknown`);
  assert.equal(notFound.status, 404);
  assert.deepEqual(await notFound.json(), { error: 'Not found' });

  const methodNotAllowed = await fetch(`${baseUrl}/api/health`, {
    method: 'POST',
  });
  assert.equal(methodNotAllowed.status, 405);
  assert.equal(methodNotAllowed.headers.get('allow'), 'GET');
  assert.deepEqual(await methodNotAllowed.json(), {
    error: 'Method not allowed',
  });
});
