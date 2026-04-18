#!/usr/bin/env tsx
/**
 * Generates src/styles.css from token definitions.
 * Run: npm run generate-css
 */

import { writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Dynamic import to allow tsx to resolve the TS source
const { generateThemeCSS } = await import('../src/tokens/css-variables.js');

const css = generateThemeCSS();
const outPath = resolve(__dirname, '../src/styles.css');
writeFileSync(outPath, css, 'utf-8');

console.log(`✓ Generated ${outPath}`);
