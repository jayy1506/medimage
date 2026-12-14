#!/usr/bin/env node
/**
 * Run all frontend & backend automated checks.
 * Usage: npm run test:all
 */

const { execSync } = require('child_process');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const FRONTEND_DIR = path.join(ROOT_DIR, 'frontend');
const BACKEND_DIR = path.join(ROOT_DIR, 'backend');

function getPythonCmd() {
  try {
    execSync('python --version', { stdio: 'ignore' });
    return 'python';
  } catch {
    return 'python3';
  }
}

console.log('[1/3] Running frontend TypeScript check...');
execSync('npx tsc --noEmit', { cwd: FRONTEND_DIR, stdio: 'inherit' });

console.log('\n[2/3] Running frontend Vitest suite...');
execSync('npm test', { cwd: FRONTEND_DIR, stdio: 'inherit' });

console.log('\n[3/3] Running backend Pytest suite...');
execSync(`${getPythonCmd()} -m pytest -v`, { cwd: BACKEND_DIR, stdio: 'inherit' });

console.log('\nAll frontend and backend checks passed!');
