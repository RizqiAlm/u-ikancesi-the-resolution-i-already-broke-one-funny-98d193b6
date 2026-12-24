// The Resolution I Already Broke: One Funny Line
// Entry for make.fun competition
// u-ikancesi-the-resolution-i-already-broke-one-funny-98d193b6
//
// The brief: one funny line, at most 160 characters, naming the New
// Year's resolution the writer already broke and how they broke it.
// The judge weighs the instant laugh first, then punchiness,
// relatability and originality.
//
// The angle chosen here: the resolution is broken before January even
// starts, and the violation is more specific than the resolution.
// An advent calendar only has December doors, so eating the January
// doors means the writer had to invent them first — the confession
// escalates inside a single sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Candidate lines considered, sharpest first. The program writes the
// winner; the rest stay here as the record of the selection.
const candidates: string[] = [
  "My resolution was no sugar in January, so on December 26 I ate the advent calendar's January doors — the ones I had to draw on myself.",
  "Resolution: no more impulse buys. I broke it buying a book called 'How to Stop Impulse Buying' at 2 a.m., express shipping.",
  "I resolved to save money in 2027, so on December 26 I bought a '2027 savings planner' for $49 and a second one as backup.",
  "My resolution was to stop lying to my fitness app; I logged this morning's nap as 'yoga' and it congratulated me on my streak.",
  "I swore I'd stop ordering takeout next year, then pre-ordered January 1st's pizza on December 28 to 'lock in the price'.",
  "Resolution: read one book a month. I broke it December 27 by reading the fridge manual cover to cover and counting it.",
  "I resolved to wake up at 5 a.m. all year; I practiced on December 30, woke at noon, and declared the rehearsal a success.",
  "Resolution: less phone time. I set a screen limit, hit it by 9 a.m. on December 29, and raised it 'for emergencies'.",
  "I promised to journal every day next year; my first entry, written December 31, just says 'starting tomorrow, for real'.",
  "My resolution was to stop snoozing my alarm; I bought a sunrise lamp, and now I snooze in simulated daylight.",
  "I resolved to cook at home in 2027, so I seasoned my takeout with herbs from the windowsill and called it farm-to-table.",
  "I swore off caffeine next year and celebrated the decision with a double espresso, to say a proper goodbye.",
  "My resolution was to be more honest, so I told my gym the truth: I only joined for the sauna, and I haven't been since.",
  "I resolved to declutter in January; I started December 26 by throwing out the decluttering book because it was taking up space.",
];

const MAX_CHARS = 160;

function pickLine(): string {
  for (const line of candidates) {
    if (line.length > 0 && line.length <= MAX_CHARS && line.trim() === line) {
      return line;
    }
  }
  throw new Error("no candidate line fits the 160 character gate");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const line = pickLine();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
