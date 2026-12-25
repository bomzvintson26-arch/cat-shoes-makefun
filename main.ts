// Cat sat on shoes — one-line late excuse, under 160 characters.
import { mkdirSync, writeFileSync } from "node:fs";
const entry = "Sorry, I'm late: at 8:03 my cat claimed both shoes, purred through my apology, and only moved when I offered the tuna I was saving for lunch.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
