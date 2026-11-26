import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });

const officeJoke = "There is no panic on earth like clicking 'Reply All' and hearing someone gasp three cubicles over.";
writeFileSync(join(outputDir, 'entry.txt'), officeJoke);
