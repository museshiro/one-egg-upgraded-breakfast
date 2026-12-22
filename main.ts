import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Fry the egg 2 minutes in olive oil; in the last 30 seconds shower on 1 tbsp dukkah — runny yolk under crunchy hazelnut, sesame and warm cumin.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
