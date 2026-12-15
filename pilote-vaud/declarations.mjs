import { readFile } from 'node:fs/promises';
import { linkSync, mkdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { dirname, join } from 'node:path';

function archiverDeclaration(dossier, version) {
  const racine = process.env.PFISTER_KDRIVE || (process.env.PFISTER_DEPOT && dirname(process.env.PFISTER_DEPOT));
  if (!racine || !statSync(join(racine, 'pilote-vaud-test')).isDirectory()) throw new Error('Dépôt du pilote absent.');
  const [mandat, annee] = dossier.split('-');
  const nom = mandat === 'alpha' ? 'Alpha' : 'Beta';
  const cible = join(racine, 'CLASSEMENT_VAUD_AUTO_TEST', annee, 'VD', 'VD_Test_'+nom+'_'+annee, '04_Declaration_Finale');
  mkdirSync(cible, { recursive: true });
  const destination = join(cible, 'declaration-'+version+'.pdf');
  const contenu = readFileSync(new URL('./essais-lecture/declaration-'+version+'.pdf', import.meta.url));
  const temporaire = join(cible, '.'+randomUUID()+'.tmp');
  writeFileSync(temporaire, contenu, { flag:'wx' });
  try {
    try { linkSync(temporaire, destination); }
    catch (err) { if (err.code !== 'EEXIST') throw err; }
    if (!readFileSync(destination).equals(contenu)) throw new Error('Le PDF existant diffère du document retenu.');
  } finally { unlinkSync(temporaire); }
}

export const declarations = new Map([
  ['alpha-2025', { mandat: 'alpha', titre: 'Alpha · 2025', versions: ['Salaire uniquement', 'Salaire et revenu accessoire'] }],
  ['alpha-2026', { mandat: 'alpha', titre: 'Alpha · 2026', versions: ['Salaire annuel'] }],
  ['beta-2025', { mandat: 'beta', titre: 'Bêta · 2025', versions: ['Salaire annuel'] }],
]);

export function preparerDeclarations(db) {
  db.exec('CREATE TABLE IF NOT EXISTS publications (dossier TEXT PRIMARY KEY, version TEXT NOT NULL, revision INTEGER NOT NULL)');
  db.exec(`CREATE TABLE IF NOT EXISTS choix_declaration (
    dossier_annee TEXT NOT NULL, revision INTEGER NOT NULL, version TEXT NOT NULL,
    date_utc TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(dossier_annee, revision)
  )`);
}

export async function gererDeclarations({ db, req, res, url, host, page, send }) {
  const [, , dossier, pdf, extra] = url.pathname.split('/');
  if (!dossier && req.method === 'GET') {
    const liens = [...declarations].map(([id, { titre }]) =>
      `<li><a href="/declarations/${id}">Déclaration · ${titre}</a></li>`);
    return send(200, page('Déclarations du pilote', '<a href="/">Retour à la file</a><ul>' + liens.join('') + '</ul>'));
  }
  const declaration = declarations.get(dossier);
  if (!declaration || extra !== undefined) return send(404, 'Déclaration introuvable.');
  const versions = declaration.versions.map((description, index) => ({
    id: dossier + '-v' + (index + 1), numero: index + 1, description
  }));
  if (pdf) {
    const version = versions.find(v => v.id + '.pdf' === pdf);
    if (!version) return send(404, 'Version introuvable pour ce dossier et cette année.');
    if (req.method !== 'GET') return send(405, 'Méthode indisponible.');
    return send(200, await readFile(new URL('./essais-lecture/declaration-' + pdf, import.meta.url)), 'application/pdf');
  }

  const dernier = db.prepare('SELECT * FROM choix_declaration WHERE dossier_annee=? ORDER BY revision DESC LIMIT 1').get(dossier);
  const revision = dernier?.revision || 0;
  if (req.method === 'GET') {
    const choix = versions.map(v => `<label><input type="radio" name="version" value="${v.id}" required
      ${v.id === dernier?.version ? 'checked' : ''}> Version ${v.numero} · ${v.description}</label>
      <a href="/declarations/${dossier}/${v.id}.pdf" target="_blank" rel="noopener">Ouvrir le PDF de la version ${v.numero}</a>`);
    const retenue = versions.find(v => v.id === dernier?.version);
    return send(200, page('Déclaration · ' + declaration.titre, `<a href="/declarations">Tous les dossiers</a>
      <p role="status">${retenue ? 'Version finale retenue : V' + retenue.numero + ' · ' + dernier.date_utc + ' UTC.' : 'Version finale à choisir.'}</p>
      <form method="post" action="/declarations/${dossier}"><fieldset><legend>Choix du gestionnaire</legend>
      ${choix.join('')}</fieldset><input type="hidden" name="revision" value="${revision}">
      <p>Ce choix prépare la publication dans l’espace client.</p><button>Enregistrer la version finale</button></form>
      ${dernier ? `<form method="post"><input type="hidden" name="revision" value="${revision}"><p>Version publiée : ${db.prepare('SELECT version FROM publications WHERE dossier=?').get(dossier)?.version || 'aucune'}</p><button name="action" value="publier">Publier V${retenue.numero}</button> <button name="action" value="retirer">Retirer la publication</button></form>` : ''}`));
  }
  if (req.method !== 'POST') return send(405, 'Méthode indisponible.');
  if (req.headers.origin !== 'http://' + host) return send(403, 'Origine locale requise.');
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 2048) return send(413, 'Formulaire trop long.');
  }
  const fields = new URLSearchParams(body);
  if (fields.has('action')) {
    if (!dernier || fields.get('revision') !== String(revision)) return send(409,'Actualisez la fiche.');
    const action = fields.get('action');
    if (action === 'publier') {
      const actuel = db.prepare('SELECT MAX(revision) AS revision FROM choix_declaration WHERE dossier_annee=?').get(dossier);
      if (actuel.revision !== revision) return send(409,'Actualisez la fiche.');
      try { archiverDeclaration(dossier, dernier.version); }
      catch (err) {
        console.error('Archivage kDrive :',err.message);
        return send(503,page('Archivage kDrive interrompu',`<p>Vérifiez le dossier synchronisé et la copie existante, puis réessayez.</p><a href="/declarations/${dossier}">Retour à la fiche</a>`));
      }
      db.prepare('INSERT OR REPLACE INTO publications VALUES (?,?,?)').run(dossier,dernier.version,revision);
    }
    else if (action === 'retirer') db.prepare('DELETE FROM publications WHERE dossier=?').run(dossier);
    else return send(400,'Action inconnue.');
    return res.writeHead(303,{Location:'/declarations/'+dossier}).end();
  }
  const version = versions.find(v => v.id === fields.get('version'));
  if (!version) return send(400, 'Choisissez une version de cette déclaration.');
  const attendu = fields.get('revision');
  if (!/^\d+$/.test(attendu)) return send(400, 'Révision incorrecte.');
  const result = db.prepare(`INSERT INTO choix_declaration(dossier_annee,revision,version)
    SELECT ?, ?, ? WHERE ? = (SELECT COALESCE(MAX(revision),0) FROM choix_declaration WHERE dossier_annee=?)`)
    .run(dossier, Number(attendu) + 1, version.id, Number(attendu), dossier);
  if (!result.changes) return send(409, page('Choix déjà modifié', `<a href="/declarations/${dossier}">Relire la version retenue</a>`));
  res.writeHead(303, { Location: '/declarations/' + dossier }).end();
}
