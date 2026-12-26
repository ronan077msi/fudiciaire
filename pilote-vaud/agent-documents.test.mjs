import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFile } from 'node:fs/promises';
import { convertirImageEnPdf, reconnaitreTexte } from './ocr-local.mjs';
import { verifierRecapitulatif } from './agent-aide-comptable.mjs';
import { ajouterAuTraitement, consulterTraitement, demarrerAgentDocuments, lirePdfPrepare, preparerAgentDocuments } from './agent-documents.mjs';

test('lecture des PDF originaux, historiques et convertis après ajout des index', t => {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  db.exec('CREATE TABLE pieces_importees(id TEXT PRIMARY KEY, contenu BLOB)');
  preparerAgentDocuments(db);
  for (const [id, conversion, copie, attendu] of [
    ['nouveau', 'PDF conservé', null, 'original'],
    ['ancien', 'PDF conservé', 'copie historique', 'copie historique'],
    ['image', 'Image convertie en PDF', 'pdf converti', 'pdf converti'],
    ['attente', '', null, null],
  ]) {
    db.prepare('INSERT INTO pieces_importees VALUES (?,?)').run(id, Buffer.from('original'));
    ajouterAuTraitement(db, id, 'application/pdf');
    db.prepare('UPDATE traitements_documents SET conversion=?,pdf=? WHERE piece=?')
      .run(conversion, copie && Buffer.from(copie), id);
    preparerAgentDocuments(db);
    assert.equal(Boolean(consulterTraitement(db, id).pdf), attendu !== null);
    const pdf = lirePdfPrepare(db, id);
    assert.equal(pdf && Buffer.from(pdf).toString(), attendu);
  }
});

test('OCR Windows français : les montants restent sur leurs lignes en image et en PDF', { skip: process.platform !== 'win32' }, async () => {
  const image = await readFile(new URL('./essais-lecture/facture-ocr-fictive.png', import.meta.url));
  const { pdf, ocr } = await convertirImageEnPdf(image, 'image/png');
  const lecturePdf = await reconnaitreTexte(pdf, 'application/pdf');
  for (const lecture of [ocr, lecturePdf]) {
    assert.equal(lecture.status, 'text-extracted');
    assert.equal(lecture.pages.length, 1);
    const lignes = lecture.pages[0].text.split('\n');
    const extrait = 'Total TTC CHF 108.10';
    assert.ok(lignes.includes(extrait), lecture.pages[0].text);
    const controle = verifierRecapitulatif([{ page: 1, texte: lecture.pages[0].text }], {
      extrait, page: 1, montantTtc: '108.10', devise: 'CHF',
    });
    assert.equal(controle.statut, 'concordant');
    assert.deepEqual(controle.preuves.slice(0, 2).map(p => p.montant), ['100.00', '8.10']);
  }
});

test('une pièce annoncée comme JPEG mais contenant un PDF passe en revue une seule fois', t => {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  db.exec('CREATE TABLE pieces_importees (id TEXT PRIMARY KEY, contenu BLOB)');
  db.prepare('INSERT INTO pieces_importees VALUES (?, ?)').run('piece', Buffer.from('%PDF-fictif'));
  preparerAgentDocuments(db);
  ajouterAuTraitement(db, 'piece', 'image/jpeg');
  ajouterAuTraitement(db, 'piece', 'image/jpeg');
  const arreter = demarrerAgentDocuments(db);
  arreter();
  const rows = db.prepare('SELECT statut, mime_detecte, pdf FROM traitements_documents').all();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].statut, 'a_verifier');
  assert.equal(rows[0].mime_detecte, 'application/pdf');
  assert.equal(rows[0].pdf, null);
});
