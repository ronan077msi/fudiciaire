import { reconnaitreTexte, convertirImageEnPdf } from './ocr-local.mjs';

export const detecterTypeFichier = contenu => {
  if (contenu.subarray(0, 5).toString('ascii') === '%PDF-') return 'application/pdf';
  if (contenu[0] === 0xff && contenu[1] === 0xd8 && contenu[2] === 0xff) return 'image/jpeg';
  if (contenu.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'image/png';
  if (contenu.subarray(0, 4).toString('ascii') === 'RIFF' && contenu.subarray(8, 12).toString('ascii') === 'WEBP') return 'image/webp';
  return '';
};

export function preparerAgentDocuments(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS traitements_documents (
    piece TEXT PRIMARY KEY, mime_declare TEXT NOT NULL, mime_detecte TEXT NOT NULL DEFAULT '',
    statut TEXT NOT NULL, conversion TEXT NOT NULL DEFAULT '', pdf BLOB,
    moteur TEXT NOT NULL DEFAULT '', ocr_statut TEXT NOT NULL DEFAULT '',
    pages_json TEXT NOT NULL DEFAULT '[]', erreur TEXT NOT NULL DEFAULT '',
    date_utc TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS idx_traitements_file ON traitements_documents(statut,date_utc,piece)`);
}

export function consulterTraitement(db, piece) {
  return db.prepare(`SELECT statut, mime_detecte, conversion, moteur, ocr_statut, pages_json, erreur,
    (pdf IS NOT NULL OR conversion='PDF conservé') AS pdf FROM traitements_documents WHERE piece=?`).get(piece);
}

export function lirePdfPrepare(db, piece) {
  return db.prepare(`SELECT COALESCE(t.pdf, CASE WHEN t.conversion='PDF conservé' THEN p.contenu END) AS pdf
    FROM traitements_documents t JOIN pieces_importees p ON p.id=t.piece WHERE t.piece=?`).get(piece)?.pdf;
}

export function ajouterAuTraitement(db, piece, mime) {
  db.prepare(`INSERT OR IGNORE INTO traitements_documents (piece,mime_declare,statut)
    VALUES (?,?,'en_attente')`).run(piece, mime);
}

export function demarrerAgentDocuments(db) {
  db.prepare("UPDATE traitements_documents SET statut='en_attente' WHERE statut='en_cours'").run();
  let occupe = false;
  const executerProchain = async () => {
    if (occupe) return;
    occupe = true;
    let row;
    let transaction = false;
    try {
      db.exec('BEGIN IMMEDIATE');
      transaction = true;
      row = db.prepare(`SELECT t.piece,t.mime_declare,p.contenu FROM traitements_documents t
        JOIN pieces_importees p ON p.id=t.piece WHERE t.statut='en_attente' ORDER BY t.date_utc,t.piece LIMIT 1`).get();
      if (row) db.prepare("UPDATE traitements_documents SET statut='en_cours',erreur='' WHERE piece=? AND statut='en_attente'").run(row.piece);
      db.exec('COMMIT');
      transaction = false;
      if (!row) return;

      const contenu = Buffer.from(row.contenu);
      const mimeDetecte = detecterTypeFichier(contenu);
      if (!mimeDetecte) throw new Error('Le contenu ne correspond à aucun format pris en charge. Le gestionnaire doit vérifier la pièce.');
      if (mimeDetecte !== row.mime_declare) {
        const erreur = `Le type détecté (${mimeDetecte}) diffère du type annoncé (${row.mime_declare}). Le gestionnaire doit vérifier la pièce.`;
        db.prepare(`UPDATE traitements_documents SET mime_detecte=?,statut='a_verifier',erreur=?,date_utc=CURRENT_TIMESTAMP WHERE piece=?`)
          .run(mimeDetecte, erreur, row.piece);
        return;
      }

      let pdf, ocr, conversion;
      if (mimeDetecte === 'application/pdf') {
        pdf = null;
        ocr = await reconnaitreTexte(contenu, mimeDetecte);
        conversion = 'PDF conservé';
      } else {
        ({ pdf, ocr } = await convertirImageEnPdf(contenu, mimeDetecte));
        conversion = 'Image convertie en PDF';
      }
      const statut = ocr.status === 'text-extracted' ? 'termine' : 'a_verifier';
      db.prepare(`UPDATE traitements_documents SET mime_detecte=?,statut=?,conversion=?,pdf=?,moteur=?,
        ocr_statut=?,pages_json=?,erreur=?,date_utc=CURRENT_TIMESTAMP WHERE piece=?`)
        .run(mimeDetecte, statut, conversion, pdf, ocr.engine || 'Windows OCR (fr-FR)', ocr.status,
          JSON.stringify(ocr.pages || []), ocr.error || '', row.piece);
    } catch (error) {
      if (transaction) {
        try { db.exec('ROLLBACK'); } catch { }
      }
      if (row) {
        try {
          db.prepare(`UPDATE traitements_documents SET statut='a_verifier',erreur=?,date_utc=CURRENT_TIMESTAMP WHERE piece=?`)
            .run(String(error.message || error).slice(0, 1200), row.piece);
        } catch { }
      }
      if (error?.code === 'SQLITE_BUSY') console.error('Agent documents occupé par une autre écriture SQLite.');
      else if (row) console.error(`Agent documents · ${row.piece}: ${error.message || error}`);
    } finally {
      occupe = false;
    }
  };
  const timer = setInterval(executerProchain, 700);
  timer.unref();
  void executerProchain();
  return () => clearInterval(timer);
}
