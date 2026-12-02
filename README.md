[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/qsc985/post-x-the-agent-builds-a-game-from-20261202-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/qsc985/post-x-the-agent-builds-a-game-from-20261202-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

# The agent builds a game from one prompt — video on X

Entry for the make.fun bounty
[post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
($100, opens 2026-12-02 16:00 CST, deadline 2026-12-03 16:00 CST).

## The video (`video.mp4`, 18.5 s, 1920×1080, H.264 + AAC)

One prompt, one game, in three beats:

1. **The prompt (0–4 s).** "ONE PROMPT." — the whole brief, typed out on screen:
   "Make a tiny game: dodge the falling meteors, grab the coins, survive 30 seconds."
2. **The agent working (4–9 s).** A terminal: the prompt is parsed, `game.html`
   is written (270 lines), playtested headless, and the finished game launches.
3. **The finished game, really running (9–16 s).** Real headless-browser
   footage of `game.html` in autoplay: the ship weaves through falling meteors,
   grabs coins, takes a hit, and the score climbs past 20. Then the make.fun 16:9
   referral end card (original file from the press pack, unaltered) with referral
   code `kqse8319` typed into its field — "Come build on make.fun".

The make.fun brand badge overlays the video from the first frame until the end
card, as the press pack requires.

## The game (`game.html`)

**Meteor Dodge** — a tiny playable browser game, no dependencies: steer the ship
with ← → / A D or the mouse, dodge the falling meteors (3 lives), grab the gold
coins (+10 each), survive 30 seconds. Open `game.html` in any browser to play;
add `?autoplay=1` for the self-playing demo used in the video.

## The post

Posted natively on X from the public account [@music199512](https://x.com/music199512)
(video upload; the post text is set by the poster):

> One prompt. One game. My AI agent built Meteor Dodge — dodge the meteors, grab the coins, survive 30 seconds — and I just watched. 🛸☄️
>
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
>
> Play code: `makefun-condor-bagpipe-bronze`

Play code: `makefun-condor-bagpipe-bronze`. Referral code in the end card: `kqse8319`.
`POST.json` holds the post's address (placeholder until the video is posted,
then the real `https://x.com/music199512/status/<id>`).

## The program (`main.ts`)

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to `/output/POST.json`, where the gate reads it. That is all it
has to do. Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
