import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const EXCUSE =
  'I had full signal the whole time; I only dropped your call because I took "let\'s take this offline" as a direct firmware command.';

function writeEntry(): void {
  if ( EXCUSE.length === 0 || EXCUSE.length > 160 || EXCUSE.includes('\n') ) {
    throw new Error(`Invalid one-line excuse length: ${EXCUSE.length}`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'entry.txt'), EXCUSE, 'utf8');
}

writeEntry();
