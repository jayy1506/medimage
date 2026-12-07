#!/usr/bin/env node
/**
 * GyaanLab Automated Local Developer Setup (Windows / macOS / Linux)
 * Usage: npm run setup:dev
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const FRONTEND_DIR = path.join(ROOT_DIR, 'frontend');
const BACKEND_DIR = path.join(ROOT_DIR, 'backend');

function run(cmd, cwd = ROOT_DIR) {
  console.log(`\n> ${cmd}`);
  execSync(cmd, { cwd, stdio: 'inherit' });
}

function hasCommand(cmd) {
  try {
    execSync(cmd, { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

console.log('====================================================');
console.log('GyaanLab — Automated Local Developer Setup');
console.log('====================================================');

// 1. Create local env files from templates if missing (never overwrite existing)
const envPairs = [
  [path.join(FRONTEND_DIR, '.env.example'), path.join(FRONTEND_DIR, '.env.local')],
  [path.join(BACKEND_DIR, '.env.example'), path.join(BACKEND_DIR, '.env')],
];

for (const [src, dest] of envPairs) {
  if (!fs.existsSync(dest) && fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`[ENV] Created ${path.relative(ROOT_DIR, dest)} from template.`);
  } else if (fs.existsSync(dest)) {
    console.log(`[ENV] Keeping existing ${path.relative(ROOT_DIR, dest)}.`);
  }
}

// 2. Install frontend dependencies (prefer deterministic lockfile install)
console.log('\n[1/4] Installing frontend dependencies...');
const hasLockfile = fs.existsSync(path.join(FRONTEND_DIR, 'package-lock.json'));
run(hasLockfile ? 'npm --prefix frontend ci' : 'npm --prefix frontend install');

// 3. Install backend Python dependencies
console.log('\n[2/4] Installing backend Python dependencies...');
const pyCmd = hasCommand('python --version') ? 'python' : 'python3';
run(`${pyCmd} -m pip install -r requirements.txt`, BACKEND_DIR);

// 4. Start local Docker databases if Docker is installed
console.log('\n[3/4] Checking Docker Compose for local databases...');
if (hasCommand('docker --version') && hasCommand('docker compose version')) {
  try {
    run('docker compose -f docker-compose.dev.yml up -d');
    console.log('[DOCKER] Local Postgres, MongoDB, and Redis containers started.');
  } catch (err) {
    console.warn('[DOCKER] Could not start containers automatically. Ensure Docker Desktop is running.');
  }
} else {
  console.warn('[DOCKER] Docker not found. Skipping container startup (frontend dev + mock Lexi + dev auth still work without Docker).');
}

// 5. Initialize & seed local databases (safe: dev_db.py refuses to touch production URLs)
console.log('\n[4/4] Initializing & seeding local dev database...');
try {
  run(`${pyCmd} scripts/dev_db.py seed`, BACKEND_DIR);
} catch (err) {
  console.warn('[DB] Local DB seed skipped or failed (check if local DB is running or backend/.env points to a remote DB).');
}

console.log('\n====================================================');
console.log('Setup complete! Run `npm run dev` to start GyaanLab.');
console.log('Frontend: http://localhost:3000');
console.log('Backend:  http://127.0.0.1:8000/api/docs');
console.log('====================================================');
