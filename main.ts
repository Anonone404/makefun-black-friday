// DealHunt hand-in for black-friday-deal-finder-01.
//
// The entry is the static site in app/ (index.html, styles.css, data.js,
// app.js — system fonts, no network loads) plus the 4 screenshots in
// screenshots/. This program copies both into the output directory and
// writes dossier.json there, using the vendored make.fun library to build
// the dossier exactly the way the scorer builds it.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Outside the grader's container MAKEFUN_OUTPUT_DIR stands in for /output.
// Node 22, standard library only; keep this file erasable TypeScript.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps, from the kit's reference/gate.json: text_max_bytes
// shapes the dossier text; the other caps refuse an entry the scorer
// would refuse (more than 4 screenshots or one over 256 KiB; more than
// 993 files/dirs in app/ or 16 MiB of app files).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
