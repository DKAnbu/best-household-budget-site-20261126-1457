// Script pengambil screenshot render asli aplikasi menggunakan Chromium headless
// Output disimpan di screenshots/ (3-4 gambar PNG/JPEG, long edge <= 1280, short edge >= 360, max 256KB)

import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, statSync, mkdirSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const appDir = join(here, 'app');
const screenshotsDir = join(here, 'screenshots');
mkdirSync(screenshotsDir, { recursive: true });

const chromePath = '/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

const server = createServer((req, res) => {
  const urlPath = req.url?.split('?')[0] || '/';
  const cleanPath = urlPath === '/' ? '/index.html' : urlPath;
  const filePath = join(appDir, cleanPath.replace(/^\/+/, ''));

  try {
    const stat = statSync(filePath);
    if (!stat.isFile()) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }
    const ext = extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
    res.end(readFileSync(filePath));
  } catch {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(8099, async () => {
  console.log('Capture server running on port 8099');

  const capture = (url, outputPath, width, height) => {
    return new Promise((resolve, reject) => {
      const args = [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--disable-dev-shm-usage',
        `--window-size=${width},${height}`,
        `--screenshot=${outputPath}`,
        '--virtual-time-budget=2000',
        url
      ];

      const p = spawn(chromePath, args);
      p.on('close', (code) => {
        if (code === 0) resolve();
        else reject(new Error(`Chrome exited with code ${code}`));
      });
    });
  };

  try {
    console.log('Capturing 1-dashboard.png (Desktop)...');
    await capture('http://localhost:8099/#dashboard', join(screenshotsDir, '1-dashboard.png'), 1280, 800);

    console.log('Capturing 2-budget.png (Desktop)...');
    await capture('http://localhost:8099/#budget', join(screenshotsDir, '2-budget.png'), 1280, 800);

    console.log('Capturing 3-calculator.png (Desktop)...');
    await capture('http://localhost:8099/#calculator', join(screenshotsDir, '3-calculator.png'), 1280, 800);

    console.log('Capturing 4-mobile.png (Phone Viewport)...');
    await capture('http://localhost:8099/#dashboard', join(screenshotsDir, '4-mobile.png'), 390, 844);

    console.log('All screenshots captured successfully!');
  } catch (err) {
    console.error('Error capturing screenshots:', err);
  } finally {
    server.close();
  }
});
