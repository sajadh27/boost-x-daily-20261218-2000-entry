# Post plan — @Sheshmatei

Prepared 2026-12-19. This is a plan only. No post has been published, no like has been made.

- X account: **@Sheshmatei** (person-confirmed public, Protect your posts off, signed-out readable, able to post/like)
- Play code (include verbatim in every post): `makefun-citadel-aurora-folder`
- make.fun link option: https://make.fun/bounty/boost-x-daily-20261218-2000
- Deadline for posts and entry: **2026-12-19T20:00:00Z**
- Pool floor post: https://x.com/makefunai/status/2130763312912814529 (id `2130763312912814529`), readable via FxTwitter; newer @makefunai posts made while entries are open also qualify

## Slot table — fill after the person chooses pool posts

| Slot | @makefunai pool post to answer | Tie method (Quote or direct Reply) | Final post text (write before posting) | Resulting @Sheshmatei post URL | Pool post liked by @Sheshmatei? |
|---|---|---|---|---|---|
| 1 | Floor post `2130763312912814529` (Shelf-Made Tycoon / $49,523 Steam launch) | Quote recommended | See `POST_DRAFTS.md` draft 1 | _not yet published_ | Person to confirm |
| 2 | Choose a different pool post from x.com/makefunai | Quote or direct Reply | Adapt draft 2 | _not yet published_ | Person to confirm |
| 3 | Choose a different pool post from x.com/makefunai | Quote or direct Reply | Adapt draft 3 | _not yet published_ | Person to confirm |
| 4 | Choose a different pool post from x.com/makefunai | Quote or direct Reply | Adapt draft 4 | _not yet published_ | Person to confirm |

Use as many slots as posts you actually publish (1–4). One post per pool post. Do not use a plain repost, a bare link, or a reply to a reply.

### Validation log — 2026-12-19 16:18Z

- Published post `https://x.com/Sheshmatei/status/2134321793858936889` (created 16:15:44Z) was added to `POSTS.json`; `main.ts` exits 0 and its output is byte-identical.
- Text checks **pass**: own words non-empty, make.fun link resolves to `https://make.fun/bounty/boost-x-daily-20261218-2000`, play code `makefun-citadel-aurora-folder` present, author public (`protected: false`).
- Pool binding **FAILS**: FxTwitter reports the quote target is `https://x.com/makefunai/status/2130055310001701155` (2026-12-07, about the Dec 7 bounty). Its id `2130055310001701155` is **below** this bounty's floor `2130763312912814529`, so it is outside the pool and the house would refuse this post. It is not the Shelf-Made Tycoon floor post the draft was written for.
- Fix chosen by the person: replace the post. The guaranteed-valid target is the floor post itself, `https://x.com/makefunai/status/2130763312912814529` (verified readable via FxTwitter). Delete the current post, Quote that floor post from @Sheshmatei, Like it, and send the new post URL for `POSTS.json`.

### Topic hints only (from other entrants' public entry titles on the live board)

The board at 16:07Z shows 379 entries whose titles mention these apparent @makefunai pool topics: **FootballGPT**, **Levla**, **Drop Studio**, **AI Renamer**, **Shelf-Made Tycoon**, a soccer-coach session planner, an agent that draws imagined places, **Scribbble**, and a JSONL tool. These are only hints to help you locate real pool posts on x.com/makefunai; do not copy anyone's words or files into this repository. Verify each candidate is an @makefunai post with id ≥ `2130763312912814529`, then rewrite the matching draft in our own words.

## Before publishing each post

1. Read the pool post and rewrite the draft so the words fit that specific post. Keep the play code and the make.fun link or `@makefunai` in the post's own text.
2. Check the "own words" remainder (text minus links, make.fun, @mentions, play code, emoji and punctuation) is non-empty and unlike the other three drafts and anything posted in the last 30 days.
3. Remember X posts cannot be edited: write the final text before tapping Post.
4. Publish from @Sheshmatei, then Like the answered @makefunai post from the same account before submitting.
5. Copy each post's Share → Copy link URL and send it to me to put in `POSTS.json`.

## After publishing

- I will replace the placeholder in `POSTS.json` with the real 1–4 URLs and re-run `main.ts`.
- No GitHub repo, bundle, or submission happens until you explicitly approve each of those steps.
- Keep every post public and every like in place until results are out (result due 2027-01-02T23:00:00Z).
