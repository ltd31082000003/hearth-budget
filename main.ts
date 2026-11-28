// HearthBudget: Entrypoint program for make.fun evaluation
// Copies static app and screenshot assets to output directory and builds dossier.json
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Ensure output directories exist
mkdirSync(outputDir, { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });

// Copy app files
cpSync(join(rootDir, 'app'), join(outputDir, 'app'), { recursive: true });

// Copy screenshots
const screenshotsDir = join(rootDir, 'screenshots');
if (existsSync(screenshotsDir)) {
  cpSync(screenshotsDir, join(outputDir, 'screenshots'), { recursive: true });
}

// Build and serialize dossier
const dossierJson = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216
});

writeFileSync(join(outputDir, 'dossier.json'), dossierJson, 'utf-8');
console.log('HearthBudget dossier successfully written to', join(outputDir, 'dossier.json'));
