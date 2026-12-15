import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');
const cssPath = path.join(rootDir, 'src', 'styles', 'global.css');

const errors = [];

if (!fs.existsSync(distDir)) {
  console.error('[audit-metrics] Missing dist/ directory. Run `npm run build` first.');
  process.exit(1);
}

// ---------------------------------------------------------------------------
// 1. Static Payload & Budget Checks (dist/)
// ---------------------------------------------------------------------------
function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else out.push(full);
  }
  return out;
}

const allFiles = walkFiles(distDir);
const byExt = new Map();
const gzipExtensions = new Set(['.html', '.css', '.js', '.svg', '.txt', '.xml']);

for (const filePath of allFiles) {
  const ext = path.extname(filePath).toLowerCase() || '(none)';
  const rawBytes = fs.statSync(filePath).size;
  if (!byExt.has(ext)) {
    byExt.set(ext, { count: 0, rawBytes: 0, gzipBytes: 0 });
  }
  const bucket = byExt.get(ext);
  bucket.count += 1;
  bucket.rawBytes += rawBytes;
  if (gzipExtensions.has(ext)) {
    bucket.gzipBytes += zlib.gzipSync(fs.readFileSync(filePath), { level: 9 }).length;
  }
}

const jsStats = byExt.get('.js') ?? { count: 0, rawBytes: 0, gzipBytes: 0 };
const cssStats = byExt.get('.css') ?? { count: 0, rawBytes: 0, gzipBytes: 0 };
const htmlStats = byExt.get('.html') ?? { count: 0, rawBytes: 0, gzipBytes: 0 };
const woff2Stats = byExt.get('.woff2') ?? { count: 0, rawBytes: 0 };
const webpStats = byExt.get('.webp') ?? { count: 0, rawBytes: 0 };
const mp4Stats = byExt.get('.mp4') ?? { count: 0, rawBytes: 0 };
const pdfStats = byExt.get('.pdf') ?? { count: 0, rawBytes: 0 };

if (jsStats.count !== 0) {
  errors.push(`Expected 0 external .js bundles in dist/, found ${jsStats.count} (${jsStats.rawBytes} B).`);
}
if (cssStats.count === 0) {
  errors.push('Expected compiled CSS asset in dist/, found 0.');
}
const maxCssGzipBytes = 20 * 1024;
if (cssStats.gzipBytes > maxCssGzipBytes) {
  errors.push(`CSS gzip size ${(cssStats.gzipBytes / 1024).toFixed(2)} KB exceeds 20.00 KB budget.`);
}

console.log('\n[audit-metrics] === 1. Build Output & Payload Budget (dist/) ===');
console.log(`  External .js bundles : ${jsStats.count} (${jsStats.rawBytes} B)`);
console.log(`  Stylesheets (.css)   : ${cssStats.count} (${(cssStats.rawBytes / 1024).toFixed(2)} KB raw / ${(cssStats.gzipBytes / 1024).toFixed(2)} KB gzip)`);
console.log(`  HTML pages (.html)   : ${htmlStats.count} (${(htmlStats.rawBytes / 1024).toFixed(2)} KB raw / ${(htmlStats.gzipBytes / 1024).toFixed(2)} KB gzip)`);
console.log(`  Self-hosted (.woff2) : ${woff2Stats.count} (${(woff2Stats.rawBytes / 1024).toFixed(2)} KB)`);
console.log(`  Optimized (.webp)    : ${webpStats.count} (${(webpStats.rawBytes / 1024).toFixed(2)} KB)`);
console.log(`  Demo videos (.mp4)   : ${mp4Stats.count} (${(mp4Stats.rawBytes / 1024).toFixed(2)} KB)`);
console.log(`  CV document (.pdf)   : ${pdfStats.count} (${(pdfStats.rawBytes / 1024).toFixed(2)} KB)`);

const htmlPages = [
  'index.html',
  'projects/fire-monitoring/index.html',
  'projects/ball-balancing/index.html',
  'tr/index.html',
  'tr/projects/fire-monitoring/index.html',
  'tr/projects/ball-balancing/index.html',
  '404.html',
];

console.log('\n  Per-Page HTML & Inline Script Footprint:');
for (const rel of htmlPages) {
  const full = path.join(distDir, rel);
  if (!fs.existsSync(full)) {
    errors.push(`Missing built HTML page for audit: dist/${rel}`);
    continue;
  }
  const buf = fs.readFileSync(full);
  const gzBytes = zlib.gzipSync(buf, { level: 9 }).length;
  const html = buf.toString('utf8');

  let inlineJsCount = 0;
  let inlineJsBytes = 0;
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!/type=["']application\/ld\+json["']/i.test(match[1])) {
      inlineJsCount += 1;
      inlineJsBytes += Buffer.byteLength(match[2], 'utf8');
    }
  }

  for (const videoMatch of html.matchAll(/<video\b([^>]*)>/gi)) {
    const preloadMatch = /\bpreload=["']([^"']+)["']/i.exec(videoMatch[1]);
    const preloadVal = preloadMatch ? preloadMatch[1].toLowerCase() : 'unset';
    if (preloadVal !== 'none') {
      errors.push(`[${rel}] <video> must use preload="none" (found "${preloadVal}").`);
    }
  }

  console.log(
    `    - ${rel.padEnd(38)} ${(buf.length / 1024).toFixed(2)} KB raw | ${(gzBytes / 1024).toFixed(2)} KB gz | ${inlineJsCount} inline scripts (${inlineJsBytes} B)`
  );
}

// ---------------------------------------------------------------------------
// 2. W3C WCAG 2.1 Level AA Contrast Verification (src/styles/global.css)
// ---------------------------------------------------------------------------
const cssSource = fs.readFileSync(cssPath, 'utf8');

function extractCssVars(pattern) {
  const match = cssSource.match(pattern);
  if (!match) return null;
  const vars = {};
  for (const item of match[1].matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
    vars[item[1]] = item[2].trim();
  }
  return vars;
}

function parseColorToRgb(colorValue, backdropRgb) {
  if (!colorValue) {
    throw new Error('Missing CSS custom property value.');
  }
  if (colorValue.startsWith('#')) {
    const hex = colorValue.slice(1);
    if (hex.length !== 6) {
      throw new Error(`Unsupported hex color "${colorValue}".`);
    }
    return [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
    ];
  }
  const rgbMatch = colorValue.match(/rgb\(\s*(\d+)\s+(\d+)\s+(\d+)(?:\s*\/\s*([\d.]+))?\s*\)/i);
  if (!rgbMatch) {
    throw new Error(`Unsupported color syntax "${colorValue}".`);
  }
  const r = Number(rgbMatch[1]);
  const g = Number(rgbMatch[2]);
  const b = Number(rgbMatch[3]);
  const alpha = rgbMatch[4] !== undefined ? Number(rgbMatch[4]) : 1;
  if (alpha === 1) return [r, g, b];

  // Alpha-composite translucent card/surface colors over base background
  return [
    Math.round(r * alpha + backdropRgb[0] * (1 - alpha)),
    Math.round(g * alpha + backdropRgb[1] * (1 - alpha)),
    Math.round(b * alpha + backdropRgb[2] * (1 - alpha)),
  ];
}

function relativeLuminance([r, g, b]) {
  const [rs, gs, bs] = [r, g, b].map((channel) => {
    const srgb = channel / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(rgbA, rgbB) {
  const lumA = relativeLuminance(rgbA);
  const lumB = relativeLuminance(rgbB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

const lightVars = extractCssVars(/:root\s*\{([^}]+)\}/);
const darkVars = extractCssVars(/\[data-theme=['"]dark['"]\]\s*\{([^}]+)\}/);

if (!lightVars || !darkVars) {
  errors.push('Failed to parse :root or [data-theme="dark"] token blocks in src/styles/global.css.');
} else {
  const requiredTextRatio = 4.5; // W3C WCAG 2.1 SC 1.4.3 (Normal Text AA)
  const requiredFocusRatio = 3.0; // W3C WCAG 2.1 SC 1.4.11 (Non-text UI / Focus Ring)

  const contrastPairs = [
    ['--text-primary', '--bg-primary'],
    ['--text-primary', '--bg-card'],
    ['--text-primary', '--bg-surface'],
    ['--text-secondary', '--bg-primary'],
    ['--text-secondary', '--bg-card'],
    ['--text-secondary', '--bg-surface'],
    ['--text-muted', '--bg-primary'],
    ['--text-muted', '--bg-card'],
    ['--text-muted', '--bg-surface'],
    ['--accent-text', '--bg-primary'],
    ['--accent-text', '--bg-card'],
    ['--accent-text', '--bg-surface'],
    ['--cta-primary-text', '--cta-primary-bg'],
    ['--cta-primary-text', '--cta-primary-hover'],
  ];

  console.log('\n[audit-metrics] === 2. W3C WCAG 2.1 Level AA Color Contrast Audit ===');
  let totalChecked = 0;

  for (const [themeLabel, vars] of [
    ['Dark Mode (Default)', darkVars],
    ['Light Mode', lightVars],
  ]) {
    console.log(`\n  ${themeLabel}:`);
    const baseBgRgb = parseColorToRgb(vars['--bg-primary'], [0, 0, 0]);
    for (const [fgToken, bgToken] of contrastPairs) {
      const fgRgb = parseColorToRgb(vars[fgToken], baseBgRgb);
      const bgRgb = parseColorToRgb(vars[bgToken], baseBgRgb);
      const ratio = contrastRatio(fgRgb, bgRgb);
      const passed = ratio >= requiredTextRatio;
      totalChecked += 1;

      if (!passed) {
        errors.push(`[${themeLabel}] ${fgToken} on ${bgToken} contrast ${ratio.toFixed(2)}:1 < ${requiredTextRatio}:1`);
      }
      if (fgToken === '--accent-text' && ratio < requiredFocusRatio) {
        errors.push(`[${themeLabel}] :focus-visible (${fgToken}) on ${bgToken} ${ratio.toFixed(2)}:1 < ${requiredFocusRatio}:1`);
      }

      console.log(
        `    - ${fgToken.padEnd(18)} on ${bgToken.padEnd(19)} => ${ratio.toFixed(2)}:1 [${passed ? 'PASS' : 'FAIL'}]`
      );
    }
  }
  console.log(`\n  Verified ${totalChecked} WCAG 2.1 AA token contrast pairs (SC 1.4.3 >= 4.5:1 & SC 1.4.11 >= 3.0:1).`);
}

if (errors.length > 0) {
  console.error(`\n[audit-metrics] FAILED with ${errors.length} error(s):`);
  for (const err of errors) console.error(`  ❌ ${err}`);
  process.exit(1);
}

console.log('\n[audit-metrics] ✅ Payload budget and WCAG 2.1 AA contrast verification passed!\n');
