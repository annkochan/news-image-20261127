// One-page newspaper image for Friday 27 November 2026 (entry.png beside this
// file): 22 numbered stories, a day-in-numbers box and a briefs column.
// This program only copies that image to the output directory; it
// generates nothing, computes nothing and runs no other code.
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

copyFileSync(new URL('./entry.png', import.meta.url), join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png'));
