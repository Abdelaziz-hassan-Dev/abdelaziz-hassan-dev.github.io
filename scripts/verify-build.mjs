import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');
const strictLaunch = process.argv.includes('--strict-launch');

const requiredFiles = [
  'index.html',
  'projects/fire-monitoring/index.html',
  'projects/ball-balancing/index.html',
  'tr/index.html',
  'tr/projects/fire-monitoring/index.html',
  'tr/projects/ball-balancing/index.html',
  '404.html',
  'cv.pdf',
  'favicon.svg',
  'robots.txt',
  'sitemap-index.xml',
];

const errors = [];
const warnings = [];

// 1. Check required output files
for (const rel of requiredFiles) {
  const full = path.join(distDir, rel);
  if (!fs.existsSync(full)) {
    errors.push(`Missing required build output: dist/${rel}`);
  }
}

// Helper to resolve internal URL path to a file inside dist/
function resolveDistTarget(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0]);
  if (!clean.startsWith('/')) return null;

  const direct = path.join(distDir, clean);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;

  const indexHtml = path.join(distDir, clean, 'index.html');
  if (fs.existsSync(indexHtml)) return indexHtml;

  const withHtml = `${direct}.html`;
  if (fs.existsSync(withHtml)) return withHtml;

  return null;
}

// Collect all HTML files in dist/
function walkHtml(dir, list = []) {
  if (!fs.existsSync(dir)) return list;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, list);
    else if (entry.name.endsWith('.html')) list.push(full);
  }
  return list;
}

const htmlFiles = walkHtml(distDir);
const idCache = new Map();

function getIdsForHtml(filePath) {
  if (idCache.has(filePath)) return idCache.get(filePath);
  const html = fs.readFileSync(filePath, 'utf8');
  const ids = new Set();
  for (const m of html.matchAll(/\bid=["']([^"']+)["']/g)) {
    ids.add(m[1]);
  }
  idCache.set(filePath, ids);
  return ids;
}

for (const htmlPath of htmlFiles) {
  const relHtml = path.relative(distDir, htmlPath).replace(/\\/g, '/');
  const html = fs.readFileSync(htmlPath, 'utf8');

  // 2. Scope exclusion checks (docs/requirements.md §4)
  if (/open to work/i.test(html)) {
    errors.push(`[${relHtml}] Forbidden "Open to work" badge text detected.`);
  }
  if (/\+90\s*552/.test(html)) {
    errors.push(`[${relHtml}] Forbidden phone number detected on website (CV only).`);
  }
  if (/GPA:\s*3\.14/i.test(html)) {
    errors.push(`[${relHtml}] Forbidden GPA detected on website (CV only).`);
  }

  // 3. Check active <AssetFrame /> placeholders
  const placeholderMatches = [...html.matchAll(/Hardware photo pending · ([^<]+)</g)];
  for (const match of placeholderMatches) {
    const msg = `[${relHtml}] Active missing-asset placeholder: ${match[1].trim()}`;
    if (strictLaunch) errors.push(msg);
    else warnings.push(msg);
  }

  // 4. Validate internal href / src attributes & hash anchors
  const attrRegex = /\b(?:href|src)=["']([^"']+)["']/g;
  for (const match of html.matchAll(attrRegex)) {
    const raw = match[1].trim();
    if (
      !raw ||
      raw.startsWith('http://') ||
      raw.startsWith('https://') ||
      raw.startsWith('mailto:') ||
      raw.startsWith('tel:') ||
      raw.startsWith('data:')
    ) {
      continue;
    }

    if (raw.startsWith('#')) {
      const anchor = raw.slice(1);
      if (anchor && !getIdsForHtml(htmlPath).has(anchor)) {
        errors.push(`[${relHtml}] Broken same-page anchor: ${raw}`);
      }
      continue;
    }

    if (raw.startsWith('/')) {
      const [pathPart, hashPart] = raw.split('#');
      const targetFile = resolveDistTarget(pathPart || '/');
      if (!targetFile) {
        errors.push(`[${relHtml}] Broken internal path: ${raw}`);
        continue;
      }
      if (hashPart && targetFile.endsWith('.html')) {
        if (!getIdsForHtml(targetFile).has(hashPart)) {
          errors.push(`[${relHtml}] Broken cross-page anchor: ${raw}`);
        }
      }
    }
  }
}

console.log(`\n[verify-build] Checked ${htmlFiles.length} built HTML pages.`);

if (warnings.length > 0) {
  console.log(`\n[verify-build] Staging Warnings (${warnings.length}):`);
  for (const w of warnings) console.log(`  ⚠️  ${w}`);
}

if (errors.length > 0) {
  console.error(`\n[verify-build] FAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  ❌ ${e}`);
  process.exit(1);
}

console.log('[verify-build] ✅ All routes, internal links, anchors, assets, and V1 scope rules passed!\n');
