import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sellerProof = "Ms. Ilyin, immortal since 1741, I've buried four undertakers";
const coreOffer = "reserve our $12-a-month funeral plan—a mahogany coffin, seven mourners, a harpist";
const closingNudge = "the funeral can wait; payments can't";

const entry = `${sellerProof}; ${coreOffer}—${closingNudge}.`;
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), entry, "utf8");
