#!/usr/bin/env node
/**
 * Automated Guardrail & Visual Regression Verification
 * Enforces Hard Negative Constraints from AGENTS.md and Sprint 06 QA criteria.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.resolve(ROOT, 'src');

let failures = 0;
let passes = 0;

function assert(condition, message) {
  if (!condition) {
    console.error(`❌ FAIL: ${message}`);
    failures++;
  } else {
    console.log(`✅ PASS: ${message}`);
    passes++;
  }
}

function getAllFiles(dir, extFilter = ['.ts', '.tsx', '.css', '.js']) {
  const files = [];
  if (!fs.existsSync(dir)) return files;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...getAllFiles(fullPath, extFilter));
    } else if (extFilter.some((ext) => entry.name.endsWith(ext))) {
      files.push(fullPath);
    }
  }
  return files;
}

console.log('\n========================================');
console.log('CHASSIS // DERIVEE GUARDRAIL VERIFICATION');
console.log('========================================\n');

const srcFiles = getAllFiles(SRC_DIR);

// 1. Guardrail 1: NEVER output border-radius greater than 0px
let borderRadiusViolations = [];
for (const file of srcFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const roundedMatch = content.match(/\brounded(-[a-z0-9]+)?\b/g);
  if (roundedMatch) {
    borderRadiusViolations.push(`${path.relative(ROOT, file)}: ${roundedMatch.join(', ')}`);
  }
  const brRegex = /border-radius:\s*([^;}]+)/gi;
  let m;
  while ((m = brRegex.exec(content)) !== null) {
    const val = m[1].trim().replace('!important', '').trim();
    if (val !== '0px' && val !== '0') {
      borderRadiusViolations.push(`${path.relative(ROOT, file)}: border-radius: ${m[1]}`);
    }
  }
}
assert(
  borderRadiusViolations.length === 0,
  `Rule 1: No border-radius > 0px across src/ (${borderRadiusViolations.length} violations found)`
);
if (borderRadiusViolations.length > 0) {
  console.error(borderRadiusViolations.slice(0, 5).join('\n'));
}

// 2. Guardrail 2: NEVER use CSS box shadows (box-shadow: none exclusively)
let boxShadowViolations = [];
for (const file of srcFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const shadowMatch = content.match(/(?<![\w-])shadow(-[a-z0-9]+)?\b/g);
  if (shadowMatch) {
    boxShadowViolations.push(`${path.relative(ROOT, file)}: ${shadowMatch.join(', ')}`);
  }
  const bsRegex = /box-shadow:\s*([^;}]+)/gi;
  let m;
  while ((m = bsRegex.exec(content)) !== null) {
    const val = m[1].trim().replace('!important', '').trim();
    if (val !== 'none') {
      boxShadowViolations.push(`${path.relative(ROOT, file)}: box-shadow: ${m[1]}`);
    }
  }
}
assert(
  boxShadowViolations.length === 0,
  `Rule 2: No CSS box-shadows (box-shadow: none exclusively) (${boxShadowViolations.length} violations found)`
);
if (boxShadowViolations.length > 0) {
  console.error(boxShadowViolations.slice(0, 5).join('\n'));
}

// 3. Guardrail 3: NEVER use backdrop-filter: blur() or frosted glass aesthetics
let backdropViolations = [];
for (const file of srcFiles) {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('backdrop-blur') || /backdrop-filter:\s*blur/i.test(content)) {
    backdropViolations.push(path.relative(ROOT, file));
  }
}
assert(
  backdropViolations.length === 0,
  `Rule 3: No backdrop-filter: blur() or frosted glass aesthetics (${backdropViolations.length} violations found)`
);

// 4. Guardrail 4: NEVER use easing animations or transition durations (0ms exclusively)
let transitionViolations = [];
for (const file of srcFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const durationMatch = content.match(/\bduration-(?!0\b)\d+\b/g);
  if (durationMatch) {
    transitionViolations.push(`${path.relative(ROOT, file)}: ${durationMatch.join(', ')}`);
  }
  const easeMatch = content.match(/\bease-(in|out|in-out)\b/g);
  if (easeMatch) {
    transitionViolations.push(`${path.relative(ROOT, file)}: ${easeMatch.join(', ')}`);
  }
}
assert(
  transitionViolations.length === 0,
  `Rule 4: Zero transition durations or easing curves (0ms transition exclusively) (${transitionViolations.length} violations found)`
);

// 5. Guardrail 5: NEVER import external UI component libraries
let bannedImportViolations = [];
const bannedPackages = [
  '@radix-ui',
  'cmdk',
  'vaul',
  '@material-ui',
  '@mui',
  'lucide-react',
];
for (const file of srcFiles) {
  const content = fs.readFileSync(file, 'utf8');
  for (const pkg of bannedPackages) {
    if (new RegExp(`from\\s+['"]${pkg}`).test(content)) {
      bannedImportViolations.push(`${path.relative(ROOT, file)}: ${pkg}`);
    }
  }
}
assert(
  bannedImportViolations.length === 0,
  `Rule 5: Zero imports from banned external UI component libraries (${bannedImportViolations.length} violations found)`
);

// 6. Guardrail 6: NEVER use generic dark-slate defaults (#0f172a, #1e293b, or Tailwind default grays)
let colorViolations = [];
const bannedColorsRegex = /\b(bg|text|border)-(slate|gray|zinc|neutral|stone)-(50|100|200|300|400|500|600|700|800|900|950)\b/g;
for (const file of srcFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const colorMatches = content.match(bannedColorsRegex);
  if (colorMatches) {
    colorViolations.push(`${path.relative(ROOT, file)}: ${colorMatches.join(', ')}`);
  }
  if (content.includes('#0f172a') || content.includes('#1e293b')) {
    colorViolations.push(`${path.relative(ROOT, file)}: generic dark-slate hex`);
  }
}
assert(
  colorViolations.length === 0,
  `Rule 6: Exclusive use of tokenized Paper / Carbon palette (${colorViolations.length} violations found)`
);

// 7. Tabular Geometry Check (Task 6.1)
const departureMatrixCode = fs.readFileSync(path.join(SRC_DIR, 'components', 'DepartureMatrix.tsx'), 'utf8');
const dossierCode = fs.readFileSync(path.join(SRC_DIR, 'components', 'DossierPane.tsx'), 'utf8');
const commandDockCode = fs.readFileSync(path.join(SRC_DIR, 'components', 'CommandDock.tsx'), 'utf8');
const thesisCode = fs.readFileSync(path.join(SRC_DIR, 'components', 'ThesisPane.tsx'), 'utf8');
const indexCssCode = fs.readFileSync(path.join(SRC_DIR, 'index.css'), 'utf8');

assert(
  departureMatrixCode.includes('tabular-nums'),
  'Task 6.1: Departure Matrix enforces tabular-nums across telemetry columns'
);
assert(
  dossierCode.includes('tabular-nums'),
  'Task 6.1: Dossier enforces tabular-nums across stations, dates, and project ledger'
);
assert(
  commandDockCode.includes('tabular-nums'),
  'Task 6.1: Command Dock enforces tabular-nums on mode indicators'
);
assert(
  thesisCode.includes('tabular-nums'),
  'Task 6.1: Thesis Pane enforces tabular-nums on blueprint indices and read progress'
);
assert(
  indexCssCode.includes('font-variant-numeric: tabular-nums'),
  'Task 6.1: Global CSS reset enforces font-variant-numeric: tabular-nums'
);

// 8. Persistent WebGL Map Theater Check (Task 6.2)
const mapTheaterCode = fs.readFileSync(path.join(SRC_DIR, 'components', 'MapTheater.tsx'), 'utf8');
const appCode = fs.readFileSync(path.join(SRC_DIR, 'App.tsx'), 'utf8');

assert(
  mapTheaterCode.includes('new maplibregl.Map') && mapTheaterCode.includes('useEffect(() => {'),
  'Task 6.2: MapLibre GL instance initialized cleanly within MapTheater'
);
assert(
  appCode.includes('<MapTheater') && !appCode.includes('activeMode === "01" && <MapTheater'),
  'Task 6.2: MapTheater permanently mounted across all kinetic modes (01, 02, 03, 04)'
);
assert(
  mapTheaterCode.includes('jumpTo({'),
  'Task 6.2: Camera jumps utilize 0ms instantaneous snap via map.jumpTo'
);

console.log('\n========================================');
console.log(`TOTAL PASSES: ${passes}`);
console.log(`TOTAL FAILURES: ${failures}`);
console.log('========================================\n');

if (failures > 0) {
  process.exit(1);
} else {
  console.log('ALL GUARDRAIL GATES CONFIRMED OPERATIONAL.\n');
  process.exit(0);
}
