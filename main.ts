import { mkdirSync, writeFileSync } from "node:fs";

// One line (max 199 chars) that sells ice to a penguin.
// Angle: not the ice he already stands on — small-batch, hand-chipped,
// artisan-made, and already wanted by the emperors. No snow/cold/fish jokes.
const LINE =
  "Forget the floe under your feet — this is small-batch glacier ice, hand-chipped by a man named Lars, served on a silver tray, and the emperor penguins are already queuing for it.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry length ${LINE.length} outside gate 1-199`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
