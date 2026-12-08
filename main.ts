// AgentQuest growth one sentence entry, proof card.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const entry = 'AgentQuest grows when every completed quest mints a shareable proof card that recruits the next agent — make finishing the advertisement.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry, revised.txt'), entry + '\n');
