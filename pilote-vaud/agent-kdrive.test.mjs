import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

test('kDrive consigne le format incohérent et ignore les fichiers hors pilote', async t => {
  const racine = await mkdtemp(join(tmpdir(), 'pfister-agent-test-'));
  t.after(() => rm(racine, { recursive: true, force: true }));
  const depot = join(racine, 'pilote-vaud-test');
  await mkdir(depot);
  const piece = 'VD-2026-TEST-A-R01__facture.pdf';
  await writeFile(join(depot, piece), 'pièce fictive');
  await writeFile(join(depot, 'hors-pilote.pdf'), 'autre');
  const script = fileURLToPath(new URL('./agent-kdrive.mjs', import.meta.url));
  execFileSync(process.execPath, [script, racine, '--once'], { timeout: 15000 });
  const sortie = join(racine, 'CLASSEMENT_VAUD_OCR_AGENT_TEST');
  const rapports = await readdir(sortie);
  assert.equal(rapports.length, 1);
  assert.match(rapports[0], /\.ocr\.json$/);
  const rapport = JSON.parse(await readFile(join(sortie, rapports[0]), 'utf8'));
  assert.equal(rapport.source, piece);
  assert.equal(rapport.statut, 'À vérifier');
});
