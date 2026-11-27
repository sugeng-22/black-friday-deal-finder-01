// Checked Deals — a Black Friday deal finder entry for black-friday-deal-finder-01
// (Node 22, standard library only).
//
// The site itself is the static app/ folder beside this file: plain HTML, CSS and
// ES modules with no build step and no network loads. Every deal it shows was found
// and price-checked by the agent that built this entry during Black Friday 2026,
// and the data file in app/ names the source each price was read from.
//
// This program is the hand-in. It copies app/ and screenshots/ into the output
// directory and writes dossier.json there with buildDossier from the vendored
// make.fun frontend library. vendor/makefun-frontend.ts must stay byte-identical
// to the kit's copy: the scorer rebuilds the dossier with its own copy and
// compares the two byte for byte.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (MAKEFUN_OUTPUT_DIR stands in for /output, which is the default.)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(root, 'app'), join(outDir, 'app'), { recursive: true });

const shotsDir = join(root, 'screenshots');
if (existsSync(shotsDir)) {
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });
}

// The caps below are the scorer's own (see the kit's gate description): at most
// 4 screenshots of 256 KiB each, at most 993 files and 16 MiB under app/, and
// the dossier's source text capped at 160 KiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
