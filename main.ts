// Lullock entry builder: stages the static game and screenshots into the
// output directory, then emits the make.fun dossier describing them.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
for (const part of ['game', 'screenshots']) {
  cpSync(join(here, part), join(outDir, part), { recursive: true });
}

try {
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log(`lullock: dossier.json written to ${outDir}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`lullock: dossier refused (${err.limit}): ${err.message}`);
  } else {
    console.error('lullock: unexpected failure', err);
  }
  process.exit(1);
}
