#!/usr/bin/env node
/**
 * Reset local development databases & re-seed synthetic data.
 * Usage: npm run reset:dev
 */

const { execSync } = require('child_process');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const BACKEND_DIR = path.join(ROOT_DIR, 'backend');

function getPythonCmd() {
  try {
    execSync('python --version', { stdio: 'ignore' });
    return 'python';
  } catch {
    return 'python3';
  }
}

console.log('Resetting local development databases & re-seeding...');
execSync(`${getPythonCmd()} scripts/dev_db.py reset`, { cwd: BACKEND_DIR, stdio: 'inherit' });
