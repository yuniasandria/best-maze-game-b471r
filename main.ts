// Emberdeep entrypoint (Node 22, standard library only).
//
// The playable game already lives beside this file as static files
// (game/index.html, a single self-contained page) and the staged renders
// live in screenshots/. This program's only job is to hand that entry in:
// copy game/ and screenshots/ into the output directory and write
// dossier.json there with the vendored make.fun library, so the dossier
// the judge reads is exactly what buildDossier derives from those files.
//
// Output directory: $ENTRY_OUT when set (the local/grader handoff
// variable), else $MAKEFUN_OUTPUT_DIR, else /output. Nothing here reads
// the network, the clock, or any random source, and files are copied in
// sorted path order, so two runs produce byte-identical trees.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
// An empty variable counts as unset, so a blank handoff still lands in /output.
const out = process.env.ENTRY_OUT || process.env.MAKEFUN_OUTPUT_DIR || '/output';

/** Every plain file under `dir`, as POSIX paths relative to it, sorted. */
function listFiles(dir: string, prefix = ''): string[] {
  const found: string[] = [];
  const entries = readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const entry of entries) {
    const rel = prefix === '' ? entry.name : `${prefix}/${entry.name}`;
    if (entry.isDirectory()) found.push(...listFiles(join(dir, entry.name), rel));
    else if (entry.isFile()) found.push(rel);
    else throw new Error(`main.ts: ${rel} is not a plain file or directory`);
  }
  return found;
}

/** Copy one entry tree (game/ or screenshots/) into the output, byte for byte. */
function copyTree(name: string): void {
  const src = join(here, name);
  const dst = join(out, name);
  mkdirSync(dst, { recursive: true });
  for (const rel of listFiles(src)) {
    const target = join(dst, rel);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, readFileSync(join(src, rel)));
  }
}

mkdirSync(out, { recursive: true });
copyTree('game');
copyTree('screenshots');

// The scorer's caps: only text_max_bytes shapes the dossier bytes; the
// rest make this program refuse exactly what the scorer would refuse
// (more than 4 screenshots or one over 256 KiB, an oversized game tree).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
