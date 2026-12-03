#!/usr/bin/env node
/**
 * Unified Process Orchestrator for Render
 * Runs both FastAPI backend (port 8000) and Next.js frontend (port $PORT / 10000)
 * Works in both Docker container and native Render Node environments.
 */

const { spawn, execSync } = require('child_process');
const http = require('http');
const path = require('path');
const fs = require('fs');

const ROOT_DIR = __dirname;
const BACKEND_DIR = path.join(ROOT_DIR, 'backend');
const FRONTEND_DIR = path.join(ROOT_DIR, 'frontend');
const PORT = String(process.env.PORT || '10000');
const BACKEND_PORT = PORT === '8000' ? '8001' : '8000';

console.log('====================================================');
console.log('🚀 Starting GyaanLab Unified Platform (FastAPI + Next.js)');
console.log(`📡 Render PORT: ${PORT}`);
console.log(`📁 Root: ${ROOT_DIR}`);
console.log('====================================================');

// 1. Detect base Python executable
function getBasePythonCommand() {
  const candidates = ['python3', 'python'];
  for (const cmd of candidates) {
    try {
      execSync(`${cmd} --version`, { stdio: 'ignore' });
      return cmd;
    } catch (e) {
      // continue
    }
  }
  return 'python3';
}

const basePythonCmd = getBasePythonCommand();
console.log(`🐍 Detected base Python command: ${basePythonCmd}`);

const VENV_DIR = path.join(ROOT_DIR, '.venv');
const VENV_PYTHON = process.platform === 'win32'
  ? path.join(VENV_DIR, 'Scripts', 'python.exe')
  : path.join(VENV_DIR, 'bin', 'python');
const VENV_PIP = process.platform === 'win32'
  ? path.join(VENV_DIR, 'Scripts', 'pip.exe')
  : path.join(VENV_DIR, 'bin', 'pip');

// 2. Ensure Python Dependencies (cached in persistent .venv or user site-packages)
function ensureDependencies() {
  console.log('🔍 Checking Python environment & dependencies...');

  // Check 1: Existing .venv with satisfied dependencies
  if (fs.existsSync(VENV_PYTHON)) {
    try {
      execSync(`"${VENV_PYTHON}" -c "import fastapi, uvicorn, pydantic, sqlalchemy, asyncpg"`, {
        stdio: 'ignore',
      });
      console.log('✅ Python dependencies already satisfied in persistent .venv (skipping installation).');
      return VENV_PYTHON;
    } catch (e) {
      console.log('⚠️ .venv exists but packages incomplete, updating...');
    }
  }

  // Check 2: Base Python with user-site packages
  try {
    execSync(`${basePythonCmd} -c "import site, sys; sys.path.insert(0, site.getusersitepackages()); import fastapi, uvicorn, pydantic, sqlalchemy, asyncpg"`, {
      stdio: 'ignore',
    });
    console.log('✅ Python dependencies already satisfied in Python environment (skipping installation).');
    return basePythonCmd;
  } catch (err) {
    console.log('📦 Python dependencies not found in current environment. Preparing persistent environment...');
  }

  const reqPath = path.join(BACKEND_DIR, 'requirements.txt');

  // Strategy A: Create persistent .venv in project root
  if (!fs.existsSync(VENV_PYTHON)) {
    console.log(`🌱 Creating persistent virtual environment at ${VENV_DIR}...`);
    try {
      execSync(`${basePythonCmd} -m venv "${VENV_DIR}"`, { stdio: 'inherit' });
    } catch (venvErr) {
      console.warn('⚠️ venv creation failed, installing via pip --break-system-packages...');
      execSync(`${basePythonCmd} -m pip install --break-system-packages --no-cache-dir -r "${reqPath}"`, {
        stdio: 'inherit',
      });
      return basePythonCmd;
    }
  }

  console.log('📦 Installing dependencies into persistent .venv (one-time setup)...');
  execSync(`"${VENV_PIP}" install --no-cache-dir -r "${reqPath}"`, {
    stdio: 'inherit',
  });
  console.log('✅ Python dependencies installed and cached in .venv.');
  return VENV_PYTHON;
}

let activePythonCmd = basePythonCmd;
try {
  activePythonCmd = ensureDependencies();
} catch (depErr) {
  console.error('⚠️ Critical warning during dependency preparation:', depErr.message);
}

// 3. Launch FastAPI Backend
console.log(`⚙️  [1/2] Launching FastAPI backend using: ${activePythonCmd} on 0.0.0.0:${BACKEND_PORT}...`);

const userLocalBin = path.join(process.env.HOME || '/opt/render', '.local', 'bin');
process.env.PATH = `${userLocalBin}:${process.env.PATH || ''}`;

const backendEnv = {
  ...process.env,
  PORT: BACKEND_PORT,
  PATH: `${userLocalBin}:${process.env.PATH || ''}`,
  PYTHONPATH: `${BACKEND_DIR}:${process.env.PYTHONPATH || ''}`,
  PYTHONUNBUFFERED: '1',
};

// Use stdio: 'inherit' so Python outputs any errors directly to Render console
const fastapiProcess = spawn(
  activePythonCmd,
  ['-m', 'uvicorn', 'app.main:app', '--host', '0.0.0.0', '--port', BACKEND_PORT],
  {
    cwd: BACKEND_DIR,
    env: backendEnv,
    stdio: 'inherit',
  }
);

let fastapiExited = false;
fastapiProcess.on('exit', (code, signal) => {
  fastapiExited = true;
  console.error(`❌ [FastAPI] Process exited with code ${code} (signal: ${signal})`);
});

// 4. Health-check FastAPI until responsive (up to 40 attempts = 20 seconds)
function waitForFastAPI(maxAttempts = 40, intervalMs = 500) {
  return new Promise((resolve, reject) => {
    let attempts = 0;

    const check = () => {
      attempts++;
      if (fastapiExited) {
        return reject(new Error('FastAPI process exited before becoming healthy'));
      }

      const req = http.get(`http://127.0.0.1:${BACKEND_PORT}/health`, (res) => {
        if (res.statusCode === 200) {
          console.log(`✅ [FastAPI] Health check passed! Responding on port ${BACKEND_PORT}.`);
          return resolve();
        }
        retry();
      });

      req.on('error', () => {
        retry();
      });

      req.setTimeout(400, () => {
        req.destroy();
        retry();
      });

      function retry() {
        if (attempts >= maxAttempts) {
          console.warn('⚠️ [FastAPI] Health check timed out, continuing to launch frontend...');
          return resolve();
        }
        setTimeout(check, intervalMs);
      }
    };

    check();
  });
}

// 5. Launch Next.js Frontend
async function startFrontend() {
  await waitForFastAPI();

  console.log(`🌐 [2/2] Launching Next.js frontend on 0.0.0.0:${PORT}...`);

  const frontendEnv = {
    ...process.env,
    PORT: PORT,
    HOSTNAME: '0.0.0.0',
    NODE_ENV: 'production',
    BACKEND_ORIGIN: `http://127.0.0.1:${BACKEND_PORT}`,
    BACKEND_INTERNAL_URL: `http://127.0.0.1:${BACKEND_PORT}/api/v1`,
  };

  let nextProcess;

  const standaloneLocations = [
    path.join(FRONTEND_DIR, 'server.js'),
    path.join(FRONTEND_DIR, '.next', 'standalone', 'server.js'),
    path.join(ROOT_DIR, 'server.js'),
  ];

  const foundStandalone = standaloneLocations.find((loc) => fs.existsSync(loc));

  if (foundStandalone) {
    const standaloneDir = path.dirname(foundStandalone);
    const targetPublic = path.join(standaloneDir, 'public');
    const targetStatic = path.join(standaloneDir, '.next', 'static');
    const srcPublic = path.join(FRONTEND_DIR, 'public');
    const srcStatic = path.join(FRONTEND_DIR, '.next', 'static');

    try {
      if (fs.existsSync(srcPublic) && !fs.existsSync(targetPublic)) {
        console.log(`📋 Syncing public assets to standalone server directory...`);
        fs.cpSync(srcPublic, targetPublic, { recursive: true });
      }
      if (fs.existsSync(srcStatic) && !fs.existsSync(targetStatic)) {
        console.log(`📋 Syncing .next/static assets to standalone server directory...`);
        fs.mkdirSync(path.dirname(targetStatic), { recursive: true });
        fs.cpSync(srcStatic, targetStatic, { recursive: true });
      }
    } catch (copyErr) {
      console.warn('⚠️ Asset sync warning:', copyErr.message);
    }

    console.log(`📦 Using Next.js standalone server: ${foundStandalone}`);
    nextProcess = spawn(process.execPath, [foundStandalone], {
      cwd: path.dirname(foundStandalone),
      env: frontendEnv,
      stdio: 'inherit',
    });
  } else {
    console.log('📦 Starting Next.js via npm start...');
    nextProcess = spawn(
      process.platform === 'win32' ? 'npm.cmd' : 'npm',
      ['--prefix', 'frontend', 'run', 'start', '--', '-p', PORT, '-H', '0.0.0.0'],
      {
        cwd: ROOT_DIR,
        env: frontendEnv,
        stdio: 'inherit',
      }
    );
  }

  nextProcess.on('exit', (code, signal) => {
    console.log(`Next.js process exited with code ${code}`);
    cleanup();
    process.exit(code || 0);
  });
}

function cleanup() {
  if (fastapiProcess && !fastapiExited) {
    console.log('Shutting down FastAPI backend...');
    fastapiProcess.kill('SIGTERM');
  }
}

process.on('SIGINT', () => {
  cleanup();
  process.exit(0);
});

process.on('SIGTERM', () => {
  cleanup();
  process.exit(0);
});

startFrontend().catch((err) => {
  console.error('Fatal initialization error:', err);
  cleanup();
  process.exit(1);
});
