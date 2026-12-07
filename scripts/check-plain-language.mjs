#!/usr/bin/env node
/**
 * Zero-dependency plain-language & cognitive-load Markdown linter.
 * Flags overly long paragraphs (> 65 words) and vague filler phrases.
 * MIT License — Gennay Tech AB (https://gennay.com)
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const MAX_PARAGRAPH_WORDS = 65;
const JARGON_PATTERNS = [
  /\bunlock your (full )?potential\b/i,
  /\btransform your (life|mindset)\b/i,
  /\bseamless(ly)?\b/i,
  /\bgame[- ]changer\b/i,
  /\bembrace the journey\b/i,
];

function collectMarkdown(target) {
  const st = statSync(target);
  if (st.isFile()) return target.endsWith(".md") ? [target] : [];
  let files = [];
  for (const entry of readdirSync(target)) {
    if (entry.startsWith(".") || entry === "node_modules") continue;
    files = files.concat(collectMarkdown(join(target, entry)));
  }
  return files;
}

const target = process.argv[2] || ".";
const files = collectMarkdown(target);
let warnings = 0;

for (const file of files) {
  const text = readFileSync(file, "utf8");
  const blocks = text.split(/\n\s*\n/);
  for (const raw of blocks) {
    const block = raw.trim();
    if (!block || block.startsWith("#") || block.startsWith("```") || block.startsWith("-") || block.startsWith("|")) {
      continue;
    }
    const words = block.split(/\s+/).length;
    if (words > MAX_PARAGRAPH_WORDS) {
      console.warn(`[LONG PARAGRAPH] ${file} (${words} words): "${block.slice(0, 72)}..."`);
      warnings++;
    }
    for (const pattern of JARGON_PATTERNS) {
      if (pattern.test(block)) {
        console.warn(`[VAGUE COPY] ${file} matched ${pattern}: "${block.slice(0, 72)}..."`);
        warnings++;
      }
    }
  }
}

console.log(`Checked ${files.length} Markdown file(s). Found ${warnings} cognitive-load warning(s).`);
process.exit(warnings > 0 ? 1 : 0);
