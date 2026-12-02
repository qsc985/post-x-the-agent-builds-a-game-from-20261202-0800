// Entry program for the make.fun video-on-X bounty
// post-x-the-agent-builds-a-game-from-20261202-0800 (Node 22, standard library only).
// It copies POST.json from the repository root to /output/POST.json, where the
// gate reads it. That is all the program has to do: the entry is the post itself.
// The post carries a short video about an AI coding agent building a tiny browser
// game (Meteor Dodge) from one prompt, ending with make.fun's referral end card
// and referral code kqse8319, posted natively on X from a public account with
// make.fun / @makefunai and play code makefun-condor-bagpipe-bronze in its text.
// POST.json names the post; the house reads the post's views and interactions
// from X. Nothing this program writes about the post is scored. The program
// takes no arguments and reads no environment other than the two directories
// above, so its two grader runs always write the same bytes.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
