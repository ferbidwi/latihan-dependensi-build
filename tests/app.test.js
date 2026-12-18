const assert = require('node:assert/strict');
const http = require('node:http');
const app = require('../index');

function getJson(port, path) {
  return new Promise((resolve, reject) => {
    http
      .get({ host: '127.0.0.1', port, path }, (res) => {
        let body = '';
        res.on('data', (chunk) => {
          body += chunk;
        });
        res.on('end', () => {
          try {
            resolve({ statusCode: res.statusCode, data: JSON.parse(body) });
          } catch (err) {
            reject(err);
          }
        });
      })
      .on('error', reject);
  });
}

async function runTests() {
  const server = app.listen(0);
  const { port } = server.address();

  try {
    const rootRes = await getJson(port, '/');
    assert.equal(rootRes.statusCode, 200);
    assert.equal(rootRes.data.app, 'latihan-dependensi-build');
    assert.equal(rootRes.data.status, 'ok');
    assert.equal(rootRes.data.expressVersion, '4.22.3');

    const healthRes = await getJson(port, '/health');
    assert.equal(healthRes.statusCode, 200);
    assert.deepEqual(healthRes.data, { status: 'healthy' });

    console.log('PASS tests/app.test.js (2/2 assertions passed)');
  } finally {
    server.close();
  }
}

runTests().catch((err) => {
  console.error('FAIL tests/app.test.js:', err);
  process.exit(1);
});
