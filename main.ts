// make.fun bounty: u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496
// "The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You"
// Entry design (template 11 persona voice): first person as the alarm clock,
// never naming itself. Triple anchor: number 3, the dog's bowl,
// time 6:47 AM. Beats: overslept
// its own alarm -> snoozed 3 times in its sleep -> tumbled off the
// nightstand; twist in the last clause (the dog is the only one in the
// house who actually listens). Logic fix: the owner never woke — the clock
// itself overslept and snoozed in its sleep. Template 1 not used: no
// AGENTS.md/rule exists in this premise, so rule-removal has nothing to
// remove.
// Deterministic, stdlib-only, no clock / randomness / network.
// Writes one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I overslept my own 6:47 AM alarm, hit snooze 3 times in my sleep, and tumbled off the nightstand by the dog's bowl — turns out he's the only one in this house who actually listens.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
