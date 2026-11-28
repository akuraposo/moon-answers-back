// moon-answers-back entrypoint.
//
// The Moon finally answers back to everyone who has ever stared up at
// it. The program writes that one line to /output/entry.txt, using only
// the Node standard library. No network, no input files, no randomness:
// every run writes the same bytes.
//
// The line: the Moon, four billion years old and tired of being wished
// upon, answers the wishes, the howls and the 2am promises with a
// comeback — every single one of them wants their love life fixed, and
// the Moon cannot even keep its own phases straight. The turn lands at
// the end, in the Moon's own wry voice. Revised from a singular "you"
// to the whole staring crowd, so the line answers everyone at once.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const LINE =
  "Four billion years of wishes, howls, and 2am promises — and every single one of you wants me to fix your love life. I can't even keep my own phases straight.";

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

await mkdir(target, { recursive: true });
await writeFile(join(target, "entry.txt"), LINE, "utf8");
