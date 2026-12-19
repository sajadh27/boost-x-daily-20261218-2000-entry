// Deterministic, standard-library-only entrypoint for the make.fun
// "Boost make.fun's newest posts on X" bounty (program/v1, node22).
// It validates the post addresses in POSTS.json and copies them to the
// output directory. It never uses the network and reads no secrets.

import fs from "node:fs";
import path from "node:path";

type PostsDocument = { posts: string[] };

const repoDir = process.env.MAKEFUN_BOT_DIR || process.cwd();
const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  (process.platform === "win32" ? path.join(repoDir, "out") : "/output");

// Accept x.com / twitter.com status addresses with a numeric post id.
// The house performs the authoritative eligibility check; this is only a
// local shape guard so a malformed file fails early and deterministically.
const STATUS_URL =
  /^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/(?:i\/web\/status\/|[A-Za-z0-9_]+\/status\/)(\d+)\/?/;

function loadPostAddresses(): string[] {
  const source = path.join(repoDir, "POSTS.json");
  const text = fs.readFileSync(source, "utf8");
  const parsed: unknown = JSON.parse(text);

  if (
    parsed === null ||
    typeof parsed !== "object" ||
    !Array.isArray((parsed as PostsDocument).posts)
  ) {
    throw new Error("POSTS.json must be an object with a posts array");
  }

  const posts = (parsed as PostsDocument).posts;
  if (posts.length < 1 || posts.length > 4) {
    throw new Error("POSTS.json must list between 1 and 4 post addresses");
  }

  for (const [index, address] of posts.entries()) {
    if (typeof address !== "string" || !STATUS_URL.test(address)) {
      throw new Error(
        `POSTS.json item ${index + 1} is not an x.com/twitter.com status address with a numeric id`,
      );
    }
  }

  return [...posts];
}

function writeOutput(posts: string[]): string {
  fs.mkdirSync(outputDir, { recursive: true, mode: 0o755 });
  const destination = path.join(outputDir, "POSTS.json");
  fs.writeFileSync(
    destination,
    JSON.stringify({ posts }, null, 2) + "\n",
    { encoding: "utf8", mode: 0o644 },
  );
  return destination;
}

function main(): void {
  const posts = loadPostAddresses();
  const destination = writeOutput(posts);
  console.log(`Copied ${posts.length} post address(es) to ${destination}`);
}

main();
