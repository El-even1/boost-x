// Entry program for the make.fun X-boost bounty (boost-x-daily-20261202-0600).
//
// The entry itself is the set of quote posts listed in POSTS.json; this
// program's only job is to hand that list over by copying POSTS.json from the
// repository root into the output directory, byte for byte. It runs on
// Node 22 with the standard library only, touches nothing outside the bot
// and output directories, and always produces the same output for the same
// POSTS.json.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(botDir, 'POSTS.json');
const targetPath = join(outputDir, 'POSTS.json');

// A post address as X's Share button gives it: https://x.com/<handle>/status/<id>,
// or the same on twitter.com, with an optional www. or mobile. prefix.
const POST_URL = /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+$/;

// Read POSTS.json and check it holds a "posts" list of 1 to 4 post addresses.
// Returns the list when the file is well formed; throws with a reason otherwise.
function readPosts(path: string): string[] {
  const parsed: unknown = JSON.parse(readFileSync(path, 'utf8'));
  if (typeof parsed !== 'object' || parsed === null || !('posts' in parsed)) {
    throw new Error('POSTS.json must be an object of the form {"posts": [...]}');
  }
  const posts = (parsed as { posts: unknown }).posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error('POSTS.json must list between 1 and 4 posts');
  }
  for (const post of posts) {
    if (typeof post !== 'string' || !POST_URL.test(post)) {
      throw new Error(`not a post address: ${String(post)}`);
    }
  }
  return posts as string[];
}

let posts: string[];
try {
  posts = readPosts(sourcePath);
} catch (err) {
  console.error(`boost-x: ${(err as Error).message}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);

// A short, deterministic summary of what was handed in (the same POSTS.json
// always prints the same lines).
console.log(`boost-x: handed in ${posts.length} post${posts.length === 1 ? '' : 's'}`);
for (const post of posts) {
  console.log(`  ${post}`);
}
