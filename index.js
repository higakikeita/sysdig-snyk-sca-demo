const express = require('express');
const _ = require('lodash');
const minimist = require('minimist');

const app = express();
const args = minimist(process.argv.slice(2));
const port = args.port || process.env.PORT || 3000;

app.get('/', (req, res) => {
  const info = _.merge({}, { app: 'sysdig-snyk-sca-demo', status: 'ok' });
  res.json(info);
});

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.listen(port, () => {
  console.log(`sysdig-snyk-sca-demo listening on :${port}`);
});
