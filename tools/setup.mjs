#!/usr/bin/env node
// npm run setup
//   Installs headless Chromium for `npm run scene -- shot` and `npm run check` (skip with --no-browser).
// The LCC Web SDK is the npm dependency `@xgrids-sdk/lcc-sdk-three`: `npm install` installs it.
// The SDK is closed source; the XGRIDS terms apply to it.
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { SDK_FILE } from './env.mjs';

if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log('usage: npm run setup [-- --no-browser]\n  installs headless Chromium (about 150 MB) for checks');
  process.exit(0);
}

if (!existsSync(SDK_FILE)) {
  console.error('LCC Web SDK missing: run `npm install` first');
  process.exit(1);
}
if (!process.argv.includes('--no-browser')) {
  console.log('Installing headless Chromium (for scene shots and checks) ...');
  try { execSync('npx playwright install chromium', { stdio: 'inherit' }); }
  catch { console.error('Chromium install failed. On Linux you may need system libraries: npx playwright install --with-deps chromium'); process.exit(1); }
}
console.log('Done. Next: npm run scene -- add <scene-folder-or-zip> --name <name>');
