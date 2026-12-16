// Boost X 20261216 entry program (Node 22, standard library only).
// The posts themselves are the entry; this program only validates POSTS.json
// and copies it byte-for-byte to the output directory. No network, no clock,
// deterministic output: the same input always produces the same bytes.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = join(botDir, 'POSTS.json');

function fail(message: string): never {
  console.error(`boost-x-20261216: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(sourcePath, 'utf8');
} catch (err) {
  fail(`POSTS.json could not be read from ${botDir}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

const posts = (parsed as { posts?: unknown })?.posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must be an object with a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must list 1 to 4 posts, found ${posts.length}`);
}

const statusPattern = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/([0-9]+)$/;
const seen = new Set<string>();
const handles = new Set<string>();
for (const post of posts) {
  const match = typeof post === 'string' ? statusPattern.exec(post) : null;
  if (!match) {
    fail(`not an x.com status address: ${String(post)}`);
  }
  if (seen.has(post)) {
    fail(`duplicate post address: ${post}`);
  }
  seen.add(post);
  handles.add(match[2].toLowerCase());
}
// All posts in one entry must come from a single X account.
if (handles.size !== 1) {
  fail(`posts must all come from one account, found ${handles.size}`);
}

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, join(outputDir, 'POSTS.json'));
} catch (err) {
  fail(`POSTS.json could not be copied to ${outputDir}: ${(err as Error).message}`);
}
