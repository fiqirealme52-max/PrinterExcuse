// Entry: one-liner — writes the entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "It worked fine all week until it heard the word 'deadline', then it played dead.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
