import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { setTimeout as attendre } from 'node:timers/promises';
import { lirePdfPrepare } from './agent-documents.mjs';
import { reconnaitreTexte } from './ocr-local.mjs';

test('dépôt PNG, JPG, JPEG et WebP puis relecture des PDF sur Windows', { timeout: 180_000 }, async t => {
  const dir = await mkdtemp(join(tmpdir(), 'pfister-test-conversion-'));
  const env = { ...process.env, PFISTER_PILOTE_DIR: dir, PFISTER_CLIENT_PORT: '0', PFISTER_RESERVE_DISQUE_MIO: '0' };
  const script = fileURLToPath(new URL('./espace-client.mjs', import.meta.url));
  let serveur;
  let db;
  t.after(async () => {
    db?.close();
    if (serveur && serveur.exitCode === null && serveur.signalCode === null) {
      const fin = once(serveur, 'exit');
      serveur.kill();
      await fin;
    }
    await rm(dir, { recursive: true, force: true });
  });
  const invitation = execFileSync(process.execPath, [script, 'inviter', 'alpha'], { env, encoding: 'utf8' });
  serveur = spawn(process.execPath, [script], { env, stdio: ['ignore', 'pipe', 'inherit'] });
  const [annonce] = await once(serveur.stdout, 'data', { signal: AbortSignal.timeout(15_000) });
  const origin = annonce.toString().match(/http:\/\/127\.0\.0\.1:\d+/)[0];
  const connexion = await fetch(origin + '/connexion', {
    method: 'POST', headers: { origin }, body: new URLSearchParams({ code: invitation.trim().split(' ').at(-1) }), redirect: 'manual',
  });
  const cookie = connexion.headers.get('set-cookie').split(';')[0];
  db = new DatabaseSync(join(dir, 'verification.sqlite'), { readOnly: true });
  db.exec('PRAGMA busy_timeout=5000');
  const heic = await fetch(origin + '/dossiers/alpha-2026/depot', {
    method: 'POST', body: await readFile(new URL('./essais-lecture/attestation-fictive.heic', import.meta.url)),
    headers: { origin, cookie, 'content-type': 'image/heic', 'x-file-name': 'facture.heic', 'x-upload-id': crypto.randomUUID() },
  });
  assert.equal(heic.status, 415);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM uploads_client').get().n, 0);
  for (const [ext, mime] of [['png', 'image/png'], ['jpg', 'image/jpeg'], ['jpeg', 'image/jpeg'], ['webp', 'image/webp']]) {
    const fichier = ext === 'jpeg' ? 'jpg' : ext;
    const original = await readFile(new URL('./essais-lecture/facture-ocr-fictive.' + fichier, import.meta.url));
    const id = crypto.randomUUID();
    const depot = await fetch(origin + '/dossiers/alpha-2026/depot', {
      method: 'POST', body: original,
      headers: { origin, cookie, 'content-type': mime, 'x-file-name': 'facture.' + ext, 'x-upload-id': id },
    });
    assert.equal(depot.status, 201, ext);
    const piece = db.prepare('SELECT piece FROM uploads_client WHERE upload_id=?').get(id).piece;
    assert.deepEqual(Buffer.from(db.prepare('SELECT contenu FROM pieces_importees WHERE id=?').get(piece).contenu), original);
    if (process.platform !== 'win32') continue;
    const etat = db.prepare('SELECT statut, erreur FROM traitements_documents WHERE piece=?');
    const limite = Date.now() + 100_000;
    let row = etat.get(piece);
    while (['en_attente', 'en_cours'].includes(row.statut) && Date.now() < limite) {
      await attendre(100);
      row = etat.get(piece);
    }
    assert.equal(row.statut, 'termine', ext + ' : ' + row.erreur);
    const pdf = Buffer.from(lirePdfPrepare(db, piece));
    assert.equal(pdf.subarray(0, 8).toString(), '%PDF-1.4');
    const lecture = await reconnaitreTexte(pdf, 'application/pdf');
    assert.equal(lecture.pages.length, 1);
    const lignes = lecture.pages[0].text.split('\n');
    for (const attendu of ['Total HT CHF 100.00', 'TVA CHF 8.10', 'Total TTC CHF 108.10']) {
      assert.ok(lignes.includes(attendu), ext + ' : ' + attendu);
    }
  }
});
