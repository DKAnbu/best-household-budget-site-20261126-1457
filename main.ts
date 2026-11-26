// Hand-in script for make.fun best-household-budget-site
// Copies app/ and screenshots/ to /output and generates dossier.json using vendor/makefun-frontend.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Pastikan output directory dibuat
mkdirSync(outputDir, { recursive: true });

// Salin direktori app/ (kode dan aset statis aplikasi anggaran)
cpSync(join(rootDir, 'app'), join(outputDir, 'app'), { recursive: true });

// Salin direktori screenshots/ bila ada
const screenshotsDir = join(rootDir, 'screenshots');
const destScreenshots = join(outputDir, 'screenshots');
mkdirSync(destScreenshots, { recursive: true });
if (existsSync(screenshotsDir)) {
  cpSync(screenshotsDir, destScreenshots, { recursive: true });
}

// Catat status ringkas
console.log(`[makefun] Copied app/ and screenshots/ to ${outputDir}`);

// Bangun dossier.json sesuai standar gate make.fun
const dossierContent = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});

writeFileSync(join(outputDir, 'dossier.json'), dossierContent);
console.log('Successfully built dossier.json for best-household-budget-site.');
