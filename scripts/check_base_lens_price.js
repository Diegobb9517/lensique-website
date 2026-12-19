import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, '..');

// 1. Verify BASE_LENS_PRICE constant exists and is a valid positive integer
const constantsPath = path.join(projectRoot, 'src', 'lib', 'constants.ts');
const constantsContent = fs.readFileSync(constantsPath, 'utf8');
const match = constantsContent.match(/export const BASE_LENS_PRICE\s*=\s*(\d+);/);
if (!match) {
  console.error('ERROR: BASE_LENS_PRICE not found in src/lib/constants.ts');
  process.exit(1);
}
const definedBasePrice = parseInt(match[1], 10);
if (isNaN(definedBasePrice) || definedBasePrice <= 0) {
  console.error(`ERROR: BASE_LENS_PRICE invalid: ${definedBasePrice}`);
  process.exit(1);
}

// 2. Security guard: ensure NO cost tables, multipliers, margin formulas, or localhost URLs exist in public/ or src/
const forbiddenTokens = [
  'MONO_COST',
  'PROG_BASE_COST',
  'PRICING_TRAMOS',
  'multFor',
  'ZeissEngine',
  'costoLista',
  'costoIva',
  'localhost:3000'
];

const scanDirs = [
  path.join(projectRoot, 'public'),
  path.join(projectRoot, 'src')
];

const violations = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (/\.(ts|tsx|js|mjs|cjs|html)$/i.test(entry.name)) {
      const content = fs.readFileSync(full, 'utf8');
      for (const token of forbiddenTokens) {
        if (content.includes(token)) {
          violations.push(`${path.relative(projectRoot, full)} contains forbidden token "${token}"`);
        }
      }
    }
  }
}

for (const d of scanDirs) walk(d);

if (violations.length > 0) {
  console.error('❌ SECURITY CHECK FAILED — Sensitive pricing data or test URL found in frontend:');
  for (const v of violations) console.error('  - ' + v);
  process.exit(1);
}

console.log(`✅ BASE_LENS_PRICE ($${definedBasePrice}) y auditoría de seguridad frontend validados (0 costos/márgenes/localhost expuestos).`);
