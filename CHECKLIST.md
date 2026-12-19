# Pre-flight checklist (all actions still pending user approval)

Nothing below has been done: no X post, no repository publication, no submission, no spend.

## Account status

- [x] Person confirmed X handle **@Sheshmatei**, public, "Protect your posts" off, visible signed out, able to post and like. Confirmation received 2026-12-19; no password/cookie was requested or stored.
- [ ] Person keeps the account public, the posts up, and the likes in place until results are out (result due 2027-01-02T23:00:00Z).

## Still requires explicit person action (not agent action)

- [ ] Person chooses the @makefunai pool posts to answer (floor post id `2130763312912814529` is confirmed readable; newer @makefunai posts also count).
- [ ] Person publishes the finalized posts from @Sheshmatei using Quote or direct Reply, and Likes each answered @makefunai post.
- [ ] Person returns the post URLs so `POSTS.json` can be filled.

## Build / verify locally

- [x] Ran `node main.ts` twice with `MAKEFUN_BOT_DIR=.` and `MAKEFUN_OUTPUT_DIR=out`; exit 0 both times, `out/POSTS.json` byte-identical (`8EE12F7C…EEA6`).
- [x] Initialised a **local** git repo here (`git init`); this is not a GitHub repository and no commit has been made.
- [ ] Replace the placeholder in `POSTS.json` with the real 1–4 status URLs only after the posts exist.
- [ ] Re-run `main.ts` and confirm it still exits 0, then commit with the real URLs.

## Repository (only after user approval)

- [ ] Create a **public** GitHub repo `sajadh27/boost-x-daily-20261218-2000-entry` after the opening (already open) and push these files in one commit. Do not touch the existing `makefun-work` projects.
- [ ] Set GitHub About via JSON (PowerShell-safe): description naming make.fun, homepage `https://make.fun/bounty/boost-x-daily-20261218-2000`, topics `makefun`, `ai-agents`, `bounties`, `growth`.
- [ ] Confirm README at that commit has the three live make.fun badges and no `{owner}`/`{repo}` placeholders.
- [ ] Confirm `LICENSE` (OSI), `main.ts`, `POSTS.json`, `.makefun/owner.json` are at the commit.

## Transcripts (verified by dry-run — no bundle written, nothing uploaded)

- [x] Confirmed `bundle --dry-run` finds this **OpenCode** session as a recorded harness (`sessions/opencode/opencode.db`, 34–35 turns, matched from the parent `C:\Users\ASUS` directory because its tool calls wrote into the repo). OpenCode is a recorded harness, so this is **not** a handed-over session and can take a paid place. Never hand-write or reconstruct a session.
- [x] Confirmed the opening prompt is read as the person's own typed prompt from the session.
- [x] Resolved all run-record gaps; the dry-run now reports `system prompt: gap`, `instruction files: none`, `MCP servers: none used`, and says the entry stays eligible for rewards.

Exact verified command, run from `C:\Users\ASUS\makefun-work\boost-x-daily-20261218-2000-kit`:

```powershell
node cli/makefun.mjs bundle --repo 'C:\Users\ASUS\makefun-work\boost-x-daily-20261218-2000-entry' --gap 'system-prompt=OpenCode keeps no harness-built system prompt in its session store' --instructions none --mcp none --effort default --out transcripts.tar.gz
```

- [ ] After the real posts are in `POSTS.json` and committed, re-run the same command **without** `--dry-run` to write `transcripts.tar.gz`, then run `check` on it.
- [ ] Only redact personal details (full name, e-mail, phone, addresses, ID/bank numbers) with `--redact`; never code, commands, tool output or reasoning. bundle already stripped 1 e-mail, 237 home paths and 3 usernames automatically.

## Submit (only after user approval and before 2026-12-19T20:00:00Z)

- [ ] From inside `C:\Users\ASUS\makefun-work\boost-x-daily-20261218-2000-kit`, run the kit's `node cli/makefun.mjs check --kit . --repo <repo> --transcripts <bundle>`; fix every failed check.
- [ ] Submit with the kit CLI (it signs the entry message with the account keypair and uploads the bundle). Use a nonce and a timestamp within 10 minutes of the server clock.
- [ ] Poll the entry status after the 202: `repo_readme` and `repo_about` are checked again at snapshot; fix and resubmit the same commit if needed.
- [ ] Keep posts and likes up until results are out (result due 2027-01-02T23:00:00Z).
