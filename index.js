const express = require('express');
const pkg = require('./package.json');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.get('/', (req, res) => {
  res.status(200).json({
    app: pkg.name,
    version: pkg.version,
    status: 'ok',
    nodeVersion: process.version,
    expressVersion: pkg.dependencies.express,
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

module.exports = app;

const brokenSyntax = ; // intentional syntax error for Latihan 6 CI fail test

