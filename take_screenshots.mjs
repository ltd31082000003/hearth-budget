import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { createReadStream, statSync, existsSync } from 'node:fs';
import { join, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const appDir = resolve(here, 'app');
const shotsDir = resolve(here, 'screenshots');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg'
};

// Start tiny static server on port 8989
const server = createServer((req, res) => {
  let urlPath = req.url?.split('?')[0] || '/';
  if (urlPath === '/') urlPath = '/index.html';
  const filePath = join(appDir, urlPath);

  try {
    const stat = statSync(filePath);
    if (!stat.isFile()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = extname(filePath);
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': stat.size
    });
    createReadStream(filePath).pipe(res);
  } catch (e) {
    res.writeHead(404);
    res.end('Not found');
  }
});

await new Promise(resolveServer => server.listen(8989, resolveServer));
console.log('Static server listening on http://localhost:8989');

const browser = await chromium.launch({ headless: true });

const shots = [
  { file: '1-dashboard.jpg', hash: '#/overview', width: 1280, height: 800 },
  { file: '2-envelopes.jpg', hash: '#/envelopes', width: 1280, height: 800 },
  { file: '3-debt-savings.jpg', hash: '#/debt-savings', width: 1280, height: 800 },
  { file: '4-mobile-bills.jpg', hash: '#/bills', width: 390, height: 844 }
];

for (const shot of shots) {
  const context = await browser.newContext({
    viewport: { width: shot.width, height: shot.height },
    deviceScaleFactor: 1
  });
  const page = await context.newPage();
  await page.goto(`http://localhost:8989/${shot.hash}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600); // let animations/svg settle

  const outPath = join(shotsDir, shot.file);
  await page.screenshot({ path: outPath, type: 'jpeg', quality: 85 });
  const size = statSync(outPath).size;
  console.log(`Saved screenshot ${shot.file}: ${size} bytes (limit 262144 bytes)`);
  await context.close();
}

await browser.close();
server.close();
console.log('All screenshots captured successfully!');
