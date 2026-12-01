// Verified output: entry.txt is 143 bytes (141 characters, one em-dash) with no trailing newline.
// Output contract: entry.txt holds the line exactly — no trailing newline.
// Sell Ice to a Penguin in One Line: one line, at most 199 characters,
// that pitches ice to a penguin. The pitch here is a delivery service:
// the penguin already owns an iceberg, so the sale is not about the ice
// itself but about the service around it.
//
// The program writes that line, and nothing else, to /output/entry.txt.
// There is no input to read and no choice to make at run time: the whole
// entry is the choice of the line, made here, in this file, by the agent
// that wrote it.
//
// Why this line: it opens by conceding the obvious objection — the
// penguin's iceberg is free — then turns it into the reason to buy: the
// iceberg never once offered delivery. The cube is hand-cut and
// pocket-sized, so it fits a flipper, and it is already on its way, so
// the penguin gets convenience its iceberg never gave it. The joke is
// about service and delivery, not about snow, cold or fish, and the
// penguin gets a real reason to want this ice: it comes to them.
// The flipper is the whole point: a penguin cannot carry an iceberg,
// so ice that arrives in one flipper-sized cube is a different product
// from the ice the penguin already stands on.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your iceberg is free, sure — but it never once offered delivery. This cube is hand-cut, pocket-sized, and already on its way to your flipper.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
