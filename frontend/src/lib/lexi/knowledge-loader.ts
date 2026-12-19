import {
  GENERATED_KNOWLEDGE_CHUNKS,
  KNOWLEDGE_INDEX_HASH,
  type StaticKnowledgeChunk,
} from "./generated-knowledge-index";

export interface KnowledgeChunk {
  id: string;
  file: string;
  section: string;
  text: string;
  terms: Record<string, number>;
}

export interface SearchResult {
  file: string;
  section: string;
  text: string;
  similarity: number;
}

export interface KnowledgeSearchOptions {
  allowedFiles?: string[];
  excludeFiles?: string[];
}

function tokenize(text: string): string[] {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u097f]+/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2);
}

function termCosineSimilarity(queryTerms: Record<string, number>, docTerms: Record<string, number>): number {
  let dot = 0;
  let qNorm = 0;
  let dNorm = 0;

  for (const [term, weight] of Object.entries(queryTerms)) {
    qNorm += weight * weight;
    if (docTerms[term]) {
      dot += weight * docTerms[term];
    }
  }
  for (const weight of Object.values(docTerms)) {
    dNorm += weight * weight;
  }

  if (qNorm === 0 || dNorm === 0) return 0;
  return dot / (Math.sqrt(qNorm) * Math.sqrt(dNorm));
}

export function getKnowledgeIndexHash(): string {
  return KNOWLEDGE_INDEX_HASH;
}

export async function getKnowledgeChunks(): Promise<KnowledgeChunk[]> {
  return GENERATED_KNOWLEDGE_CHUNKS as StaticKnowledgeChunk[];
}

export async function searchKnowledge(
  query: string,
  topK = 5,
  minSimilarity = 0.18,
  options?: KnowledgeSearchOptions
): Promise<SearchResult[]> {
  const chunks = await getKnowledgeChunks();
  if (chunks.length === 0) return [];

  const tokens = tokenize(query);
  if (tokens.length === 0) return [];

  const queryTerms: Record<string, number> = {};
  for (const tok of tokens) {
    queryTerms[tok] = (queryTerms[tok] || 0) + 1;
  }

  const allowedSet = options?.allowedFiles ? new Set(options.allowedFiles) : null;
  const excludedSet = options?.excludeFiles ? new Set(options.excludeFiles) : null;

  const scored: SearchResult[] = [];
  for (const chunk of chunks) {
    if (allowedSet && !allowedSet.has(chunk.file)) continue;
    if (excludedSet && excludedSet.has(chunk.file)) continue;

    const sim = termCosineSimilarity(queryTerms, chunk.terms);
    if (sim >= minSimilarity) {
      scored.push({
        file: chunk.file,
        section: chunk.section,
        text: chunk.text,
        similarity: sim,
      });
    }
  }

  scored.sort((a, b) => b.similarity - a.similarity);
  return scored.slice(0, topK);
}
