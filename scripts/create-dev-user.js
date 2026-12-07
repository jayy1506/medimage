#!/usr/bin/env node
/**
 * GyaanLab Local Developer Account Creator
 * Creates a local-only user in the Firebase Auth Emulator + local PostgreSQL.
 * Usage: npm run dev:create-user -- --email dev@example.com --password DevPass123 --name "Dev Name" --role student
 */
const { execFileSync } = require("child_process");
const path = require("path");

const ROOT_DIR = __dirname ? path.resolve(__dirname, "..") : process.cwd();
const BACKEND_DIR = path.join(ROOT_DIR, "backend");
const pythonExe = process.platform === "win32" ? "python" : "python3";
const extraArgs = process.argv.slice(2);

try {
  execFileSync(pythonExe, ["scripts/dev_db.py", "create-user", ...extraArgs], {
    cwd: BACKEND_DIR,
    stdio: "inherit",
  });
} catch (err) {
  process.exit(err.status || 1);
}
