import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_ROOT = path.resolve(__dirname, "..");
const KNOWLEDGE_DIR = path.join(FRONTEND_ROOT, "knowledge");
const OUTPUT_FILE = path.join(FRONTEND_ROOT, "src", "lib", "lexi", "generated-knowledge-index.ts");

const REQUIRED_KNOWLEDGE_FILES = [
  "faq.md",
  "features.md",
  "overview.md",
  "roles-and-permissions.md",
  "setup.md",
  "troubleshooting.md",
  "user-guide.md",
];

function tokenize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u097f]+/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2);
}

function buildTermFreq(text) {
  const freq = {};
  for (const tok of tokenize(text)) {
    freq[tok] = (freq[tok] || 0) + 1;
  }
  return freq;
}

function chunkMarkdown(file, content) {
  const lines = content.split(/\r?\n/);
  const chunks = [];
  let currentSection = "General";
  let buffer = [];

  const flushBuffer = () => {
    const text = buffer.join("\n").trim();
    if (text.length > 0) {
      const chunkSize = 400;
      const overlap = 50;
      let start = 0;
      while (start < text.length) {
        const slice = text.slice(start, start + chunkSize).trim();
        if (slice.length > 20) {
          chunks.push({
            file,
            section: currentSection,
            text: slice,
          });
        }
        start += chunkSize - overlap;
      }
    }
    buffer = [];
  };

  for (const line of lines) {
    const headerMatch = line.match(/^#{1,4}\s+(.*)/);
    if (headerMatch) {
      flushBuffer();
      currentSection = headerMatch[1].trim();
    } else {
      buffer.push(line);
    }
  }

  flushBuffer();
  return chunks;
}

function main() {
  if (!fs.existsSync(KNOWLEDGE_DIR) || !fs.statSync(KNOWLEDGE_DIR).isDirectory()) {
    console.error(`[build-knowledge-index] FATAL: Missing knowledge directory at ${KNOWLEDGE_DIR}`);
    process.exit(1);
  }

  const entries = fs
    .readdirSync(KNOWLEDGE_DIR, { withFileTypes: true })
    .filter((e) => e.isFile() && e.name.endsWith(".md") && !e.name.startsWith(".env"))
    .map((e) => e.name)
    .sort();

  for (const reqFile of REQUIRED_KNOWLEDGE_FILES) {
    if (!entries.includes(reqFile)) {
      console.error(`[build-knowledge-index] FATAL: Required knowledge file missing: ${reqFile}`);
      process.exit(1);
    }
  }

  const hash = crypto.createHash("sha256");
  const rawChunks = [];

  for (const file of entries) {
    const fullPath = path.join(KNOWLEDGE_DIR, file);
    const content = fs.readFileSync(fullPath, "utf8");
    hash.update(`${file}:${content}`);
    rawChunks.push(...chunkMarkdown(file, content));
  }

  if (rawChunks.length === 0) {
    console.error("[build-knowledge-index] FATAL: Generated 0 knowledge chunks.");
    process.exit(1);
  }

  const chunks = rawChunks.map((raw, idx) => ({
    id: `chunk-${idx}`,
    file: raw.file,
    section: raw.section,
    text: raw.text,
    terms: buildTermFreq(`${raw.file} ${raw.section} ${raw.text}`),
  }));

  const indexHash = hash.digest("hex");
  const banner = [
    "// AUTO-GENERATED AT BUILD TIME by scripts/build-knowledge-index.mjs",
    "// Do not edit manually. Source: frontend/knowledge/*.md",
    "",
    "export interface StaticKnowledgeChunk {",
    "  id: string;",
    "  file: string;",
    "  section: string;",
    "  text: string;",
    "  terms: Record<string, number>;",
    "}",
    "",
    `export const KNOWLEDGE_INDEX_HASH = ${JSON.stringify(indexHash)};`,
    `export const GENERATED_KNOWLEDGE_CHUNKS: StaticKnowledgeChunk[] = ${JSON.stringify(chunks, null, 2)};`,
    "",
  ].join("\n");

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, banner, "utf8");
  console.log(
    `[build-knowledge-index] Generated ${chunks.length} chunks from ${entries.length} files (hash=${indexHash.slice(0, 12)}) -> ${path.relative(FRONTEND_ROOT, OUTPUT_FILE)}`
  );
}

main();
