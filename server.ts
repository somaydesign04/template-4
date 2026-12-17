import express from 'express';
import fs from 'node:fs';
import path from 'node:path';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const SITE_ROOT = path.resolve(process.cwd(), 'www.oursafarnama.com');

app.get('/', (_req, res) => {
  res.redirect(302, '/demo-4');
});

app.get('/demo-4', (_req, res) => {
  res.sendFile(path.join(SITE_ROOT, 'demo-4.html'));
});

app.get('/api/analytics/eligibility', (_req, res) => {
  const eligibilityPath = path.join(SITE_ROOT, 'api', 'analytics', 'eligibility.html');
  if (fs.existsSync(eligibilityPath)) {
    res.type('application/json').sendFile(eligibilityPath);
  } else {
    res.json({ allowed: true });
  }
});

app.use(
  express.static(SITE_ROOT, {
    extensions: ['html'],
    index: ['index.html'],
  })
);

app.use((_req, res) => {
  res.status(404).sendFile(path.join(SITE_ROOT, 'demo-4.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});
