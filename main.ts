// Germany in Numbers — hand-in entrypoint (written from scratch).
//
// What this program does:
//   1. Copies app/ and screenshots/ from this repository into the
//      output directory (MAKEFUN_OUTPUT_DIR, default /output).
//   2. Writes dossier.json there, built by buildDossier from the
//      vendored makefun-frontend.ts — the dossier is the byte-exact
//      description of the site the judge reads.
//
// Node 22, standard library only. No network, no build step, no
// dependencies. The run is deterministic: two runs over the same
// repository produce byte-identical output.
import { cp, mkdir, readdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const appDir = join(repoRoot, "app");
const shotsDir = join(repoRoot, "screenshots");

// Fail fast with a clear message if the hand-in is incomplete.
for (const dir of [appDir, shotsDir]) {
  const entries = await readdir(dir);
  if (entries.length === 0) {
    throw new Error(`hand-in incomplete: ${dir} is empty`);
  }
}

await mkdir(outDir, { recursive: true });

// Copy the whole site and its screenshots into the output directory.
await cp(appDir, join(outDir, "app"), { recursive: true });
await cp(shotsDir, join(outDir, "screenshots"), { recursive: true });

// Build the dossier from the copied app/ and screenshots/ and write it.
// buildDossier takes the output directory (which holds app/ and
// screenshots/) and the caps, and returns the dossier.json bytes.
// Limits are the competition's gates: 993 files / 16 MiB for app/,
// 4 screenshots of at most 256 KiB each, dossier text at most 160 KiB.
const dossier = await buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});

await writeFile(join(outDir, "dossier.json"), dossier);

console.log(`Germany in Numbers: wrote ${outDir}/app, ${outDir}/screenshots, ${outDir}/dossier.json`);
