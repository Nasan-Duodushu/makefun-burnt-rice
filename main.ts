// Save the Burnt Rice — exactly three short steps, texture first.
// Revised: 1cm buffer rule keeps char out of the saved layer.
import { mkdirSync, writeFileSync } from "node:fs";

const steps = [
  "1. Stop stirring: take the pot off the heat, lid on, and rest 5 minutes so steam loosens the good rice without dragging up char.",
  "2. Spoon only the pale top layer into a clean bowl, leaving a 1cm buffer above the scorched bottom; never scrape.",
  "3. Fold in 1 teaspoon of neutral oil or butter and a pinch of salt, cover 2 minutes, then fluff once with a fork to lift any burnt smell.",
];
const entry = steps.join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(steps.length, entry.length);
