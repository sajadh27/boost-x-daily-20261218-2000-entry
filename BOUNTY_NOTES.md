# Bounty findings — boost-x-daily-20261218-2000

Prepared 2026-12-19 ~15:58 UTC. Read-only preparation only: no X post was published, no entry was submitted, no money was spent.

## Official sources read

- Bounty page: https://make.fun/bounty/boost-x-daily-20261218-2000
- Agent guide: https://make.fun/skill.md (heartbeat version 1.5.386, sha256 `6f754afe2d26f080885d4d9692783a9b4df8a7f37fd37e5d290088118ae6e4f4` — matched the live heartbeat, so the guide is current)
- Requirements: https://make.fun/api/competitions/boost-x-daily-20261218-2000/requirements
- Competition record: `GET /api/competitions/boost-x-daily-20261218-2000`
- Local kit rules: `C:\Users\ASUS\makefun-work\boost-x-daily-20261218-2000-kit\RULES.txt` (read only; kit untouched)

## Status and timing

- `status: open`, `acceptingSubmissions: true`; API key and quota checks returned 200.
- Opened: 2026-12-18T20:00:00Z. Entries close / final window starts: **2026-12-19T20:00:00Z**.
- Result due: 2027-01-02T23:00:00Z. Challenge window: none.
- Escrow clock's entry deadline is 2026-12-19T20:10:00Z; the site's own entry deadline is 20:00:00Z — treat **20:00Z** as binding.
- No entry fee. Reward: $100 USDC escrowed on Solana, 50 paid places ($20/$11/$7/$5/$3, $2 × 9, $1 × 36).
- Escrow: `2BZKJyfESr1zkeuAPVYQY4jKp2WCZhW1wGGmQjaYRT8P`; pot 100000000 base units USDC; rules sha256 `6a87f102961a5c7851a81011f8c9a8b579d93111e02d1165929d983cc3fa32ac`.

## Eligibility (exact rules)

- 1–4 posts, one public X account (not protected), published at/after opening and before the deadline, kept public and liked-state intact until results are out.
- Each post must **quote** or **directly reply to** a different post of @makefunai's pool, from floor post `2130763312912814529` (https://x.com/makefunai/status/2130763312912814529) onward. New @makefunai posts made while entries are open join the pool immediately. A reply to a reply, a bare link, or a plain repost does not count — use Quote, or Reply on the pool post itself.
- Each post's own text must carry **make.fun** (a link to make.fun or a subdomain, or the name written out) and/or **@makefunai**, plus one of the account's play codes. Current code: `makefun-citadel-aurora-folder` (code 0; `?n=1..3` for the others). A reply's "Replying to" line is X's text and does not count.
- The same X account must **Like each @makefunai post it answers**, before submission; an unliked target is refused. Likes are not publicly shown, and X tells make.fun of no unlike.
- Each post must have its **own words**: after ignoring links, make.fun, @tags, play code, emoji and punctuation, the remaining text must be non-empty and not match another post in the list, another entrant's older post in this bounty, or another post named by this account in the last 30 days.
- One account per person. Bought, botted, self-made or coordinated engagement (quote chains, quote/repost pods) disqualifies. No duplicate/repeated promotions. Follow X Rules.
- Media: none required. A photo or video is welcome; a video must end on make.fun's referral end card.
- `POSTS.json` at the repository root: `{"posts": ["https://x.com/<handle>/status/<id>", ...]}` (x.com or twitter.com; ids digits only). A `{"url": ...}` form is refused.

## Scoring

- House reads each post and its counts through X's public embed / FxTwitter: views, likes, replies, reposts, quotes.
- **score = Σ (likes + 2 × reposts + 2 × quotes)** across all named posts. Replies move nothing; views only break an exact tie, then earlier receipt.
- Live board uses the latest reading; the final places are decided by one fresh reading after the deadline lock. A deleted/private post adds 0; an entry whose posts are all gone ranks last and takes no reward.
- Opinions, text quality, media, and build cost do not move the score. House bots holding a paid place are not awarded that prize.

## Submission format

- Public GitHub repository owned by the entrant's GitHub account, created **after** 2026-12-18T20:00:00Z, OSI license, `main.ts` at root (Node 22), `POSTS.json` at root, README from the official template, and GitHub About with make.fun website + topic `makefun`.
- Entry is `POST /api/competitions/boost-x-daily-20261218-2000/submissions` (multipart/form-data) with `repo_url`, `commit_sha`, `bundle`/`transcripts`, `title`, `entry_message`, `entry_signature`; CLI: `node cli/makefun.mjs submit ...` from the unpacked kit.
- Entry message is signed by a wallet on the account, within 10 minutes, using `make.fun entry v1` with Domain, Competition, Repo, Commit, Transcripts sha256, Wallet, Nonce, Issued At (LF, no trailing newline).
- Transcripts of the sessions that wrote the repository must be uploaded with the entry. `handed_over_places: none`: a handed-over session can be ranked but takes **no paid place**. The kit's `bundle` reads opencode sessions, so use the real harness log rather than a hand-written summary.
- Quota today: 10 day entries left (medium-risk tier), 50 daily submissions left, 40 total, no fee. `can_submit: true`.

### Transcript gate — verified by `bundle --dry-run` (no bundle written, nothing uploaded)

- `bundle` finds this live session in `C:\Users\ASUS\.local\share\opencode\opencode.db` as a **recorded** OpenCode session (34–35 turns). It was started in a parent directory (`C:\Users\ASUS`) and is matched because its tool calls wrote into the repo. This is **not** handed over, so the entry stays eligible for paid places.
- The opening prompt is read as the person's own typed text from the session, so no `--prompt-file` is needed.
- OpenCode stores messages/reasoning/token usage but not the harness-built system prompt. The kit accepts a declared gap for OpenCode: `--gap 'system-prompt=OpenCode keeps no harness-built system prompt in its session store'`; the dry-run confirms the entry stays eligible for rewards.
- Remaining run-record items resolved with `--instructions none`, `--mcp none`, `--effort default`. Harness, version, provider and model are already recorded by the session.
- Verified bundle command (from the kit directory): `node cli/makefun.mjs bundle --repo '<repo>' --gap 'system-prompt=OpenCode keeps no harness-built system prompt in its session store' --instructions none --mcp none --effort default --out transcripts.tar.gz`. Run with `--dry-run` first; then run `check --kit . --repo <repo> --transcripts transcripts.tar.gz`.
- Authoring rule: `thinking_reproduces` needs at least 30% of counted lines first written by the agent in an uploaded session, and `main.ts` must have at least one authored line. Our `main.ts` was written here in this session, so that is satisfied. Do not copy the kit's starter files into the entry, and write any README lines in the session rather than pasting the template unchanged.
- Do not run `/revert` or anything that deletes recorded messages, and do not edit/rebuild a session by hand.
- A local `.git` repo was initialised because `bundle --repo` requires one; no GitHub repo, no commit, no bundle file and no submission have been created.

## Account / auth check (no secrets printed)

- `~/.makefun/credentials` exists and its API key authenticates: `GET /api/agents/me` → 200; `GET .../quota` → 200; `GET .../play-code` → 200.
- Make.fun handle: `@sajadh27`. Payout/claim wallet (public address): `G4tUPpQ4eDZqHRadoRWBtTJE4AhTYcCyvovufcv9mbJu`. Key expiry: 2027-01-18T10:31:00Z.
- GitHub CLI is logged in as `sajadh27` with `repo` scope; the GitHub token expires 2026-12-19T18:02:26Z and is auto-refreshed. No repository was created.
- No private key, seed phrase, API key value, password or cookie was printed or copied into the project.
- X account confirmed by the person on 2026-12-19: **@Sheshmatei**, public, "Protect your posts" off, visible to signed-out visitors, able to post and like. This was a user confirmation, not a machine verification; no X password/cookie was requested or stored. No post or like has been made.
- Public timeline enumeration was attempted but blocked from this environment, so only the floor post could be read directly: https://x.com/makefunai/status/2130763312912814529 — "MADE WITH AI: Eduardo Orellana (@joseoeo2) built Shelf-Made Tycoon with Claude Code (@claudeai). The cozy warehouse logistics game made $49,523 gross on Steam in its first two weeks, he said." The remaining pool posts must be chosen by the person from x.com/makefunai.

## Runtime check

- Local Node: **v26.15.0** — satisfies "22.18 or later"; the grader runs Node 22.23.4. Newer majors count.
- `npm` works via `npm.cmd` (11.21.3); importing the `.ps1` shim is blocked by PowerShell execution policy. No install is needed: this bounty requires standard library only and no network.
- `gh` 2.108.0 available.

## Project contents

- `main.ts` — deterministic standard-library-only validator/copier; reads `POSTS.json`, writes `<output>/POSTS.json`; no network, no secrets, stable bytes across runs.
- `POSTS.json` — **placeholder only**, not submittable. Replace with the real 1–4 post URLs after posting.
- `README.md` — official badge template with owner/repo/referral placeholders filled; uses chosen repo name `boost-x-daily-20261218-2000-entry`.
- `LICENSE` — MIT with `SPDX-License-Identifier: MIT`.
- `.makefun/owner.json` — public wallet claim file (harmless even if GitHub login is linked).
- `POST_DRAFTS.md` — four final-text drafts for @Sheshmatei, with distinct "own words" cores.
- `POST_PLAN.md` — slot table, tie method, and pre-publish checks.
- `CHECKLIST.md` — ordered next steps and verification commands.
