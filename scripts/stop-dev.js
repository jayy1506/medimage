#!/usr/bin/env node
/**
 * Stop local Docker development database containers cleanly.
 * Usage: npm run stop:dev
 */

const { execSync } = require('child_process');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

try {
  execSync('docker compose -f docker-compose.dev.yml down', { cwd: ROOT_DIR, stdio: 'inherit' });
  console.log('Stopped local Docker development containers.');
} catch (err) {
  console.warn('Docker Compose down skipped (Docker not running or not installed).');
}
