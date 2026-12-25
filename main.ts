import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const EXCUSE =
  'My signal was full; I dropped your call to execute your spoken command: "let\'s take this offline."';

function writeEntry(): void {
  const bytes = Buffer.byteLength(EXCUSE, 'utf8');
  if (bytes < 1 || bytes > 160 || EXCUSE.trim().length === 0 || EXCUSE.includes('\n')) {
    throw new Error(`Invalid one-line excuse (${bytes} bytes)`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'entry.txt'), EXCUSE, 'utf8');
}

writeEntry();
