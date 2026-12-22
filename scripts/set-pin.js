// Membaca INVESTMENT_PIN dari .env lalu menulis assets/pin.js berisi HASH-nya (bukan PIN asli).
// Jalankan setiap kali PIN diganti:  node scripts/set-pin.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = path.join(__dirname, '..');
const envFile = path.join(root, '.env');
if (!fs.existsSync(envFile)) { console.error('File .env tidak ditemukan.'); process.exit(1); }

const env = Object.fromEntries(
  fs.readFileSync(envFile, 'utf8').split(/\r?\n/)
    .filter((l) => l.trim() && !l.trim().startsWith('#') && l.includes('='))
    .map((l) => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]; })
);

const pin = env.INVESTMENT_PIN;
if (!/^\d{6}$/.test(pin || '')) { console.error('INVESTMENT_PIN di .env harus tepat 6 digit angka.'); process.exit(1); }

const ITER = 200000;
const salt = crypto.randomBytes(16).toString('hex');
const hash = crypto.pbkdf2Sync(pin, salt, ITER, 32, 'sha256').toString('hex');

fs.writeFileSync(
  path.join(root, 'assets', 'pin.js'),
  `/* Dibuat otomatis oleh scripts/set-pin.js. Berisi hash PIN, bukan PIN asli. */\nwindow.DIC_PIN = { salt: '${salt}', iter: ${ITER}, hash: '${hash}' };\n`
);
console.log('assets/pin.js diperbarui. Commit file itu agar PIN baru berlaku di situs.');
