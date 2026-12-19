import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const apiBase = (process.env.VITE_POS_API_URL || 'https://lensique-pos.onrender.com').replace(/\/$/, '');
const outPath = path.join(__dirname, '..', 'public', 'api-config.js');
const content = `window.__LENSIQUE_API_BASE__ = ${JSON.stringify(apiBase)};\n`;

fs.writeFileSync(outPath, content, 'utf8');
console.log(`Generated public/api-config.js (${apiBase})`);
