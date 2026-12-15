import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';

type Piece = {
  source: string;
  numero?: string; // Numéro réservé par mandat et période dans le kit fictif.
  categorie: string;
  libelle: string;
  renvoi?: { origine: string; libelle: string };
};

const alpha = { id: 'VD-2026-TEST-A', dossier: '2026/VD/VD_Test_Alpha_2026' };
const beta = { id: 'VD-2026-TEST-B', dossier: '2026/VD/VD_Test_Beta_2026' };

// Le registre décrit les réceptions et la nomenclature des pièces fictives du pilote.
const registre = new Map([
  ['VD-2026-TEST-A-R01', {
    mandat: alpha,
    pieces: new Map<string, Piece>([
      ['questionnaire.pdf', { source: 'src-a-1', numero: '01', categorie: '00', libelle: 'Admin_Questionnaire_Fiscal_Client' }],
      ['certificat-salaire.pdf', { source: 'src-a-2', numero: '02', categorie: '01', libelle: 'Revenu_Certificat_Salaire_Atelier_Alpha' }],
    ]),
  }],
  ['VD-2026-TEST-B-R01', {
    mandat: beta,
    pieces: new Map<string, Piece>([
      ['questionnaire.pdf', { source: 'src-b-1', numero: '01', categorie: '00', libelle: 'Admin_Questionnaire_Fiscal_Client' }],
      ['certificat-salaire.pdf', { source: 'src-b-2', numero: '02', categorie: '01', libelle: 'Revenu_Certificat_Salaire_Atelier_Beta' }],
    ]),
  }],
  ['VD-2026-TEST-A-R02', {
    mandat: alpha,
    pieces: new Map<string, Piece>([
      ['attestation-3a.pdf', { source: 'src-a-3', numero: '03', categorie: '03', libelle: 'Prevoyance_3e_Pilier_A_Caisse_Demonstration' }],
      ['certificat-salaire.pdf', {
        source: 'src-a-4',
        categorie: '01',
        libelle: 'Revenu_Certificat_Salaire_Atelier_Alpha',
        renvoi: { origine: 'VD-2026-TEST-A-R01/src-a-2', libelle: 'Certificat_Salaire_R02' },
      }],
    ]),
  }],
]);

const colonnes = [
  'reception', 'mandat', 'source_simulee', 'fichier_original', 'categorie_fiscale',
  'piece_numero', 'decision', 'doublon_de', 'fichier_kdrive', 'dossier_cible', 'nom_cible',
] as const;
type Ligne = Record<typeof colonnes[number], string>;

// Renvois du kit identifiés par le dossier de dépôt et la référence initiale.
const renvoisDuPilote = new Map([
  ['Alpha Pilote/VD-2026-TEST-A-R01', 'VD-2026-TEST-A-R03'],
  ['Beta Pilote/VD-2026-TEST-B-R01', 'VD-2026-TEST-B-R02'],
  // Deux réceptions supplémentaires réservées à la simulation sur PC.
  ['Alpha Mobile/VD-2026-TEST-A-R01', 'VD-2026-TEST-A-R04'],
  ['Beta Mobile/VD-2026-TEST-B-R01', 'VD-2026-TEST-B-R03'],
]);

function identifierSource(depot: string, fichier: { parentPath: string; name: string }) {
  const nom = fichier.name;
  const separateur = nom.indexOf('__');
  const prefixe = separateur < 0 ? '' : nom.slice(0, separateur);
  const nomOriginal = separateur < 0 ? nom : nom.slice(separateur + 2);
  const parent = relative(depot, fichier.parentPath).replaceAll('\\', '/');
  const secondeReception = renvoisDuPilote.get(parent + '/' + prefixe);
  return { prefixe, nomOriginal, secondeReception, chemin: parent ? parent + '/' + nom : nom };
}

function ligneCsv(champs: readonly string[]) {
  return champs.map((champ) => '"' + champ.replaceAll('"', '""') + '"').join(';');
}

async function construireInventaire(depot: string) {
  const nomsOrdonnes = [...registre].flatMap(([reference, reception]) =>
    [...reception.pieces.keys()].map((nom) => reference + '__' + nom),
  );
  const ordre = new Map(nomsOrdonnes.map((nom, index) => [nom, index]));
  const fichiers = (await readdir(depot, { recursive: true, withFileTypes: true }))
    .filter((fichier) => fichier.isFile() && /\.(pdf|heic|jpe?g|png)$/i.test(fichier.name))
    .sort((a, b) => Number(Boolean(identifierSource(depot, a).secondeReception)) - Number(Boolean(identifierSource(depot, b).secondeReception))
      || (ordre.get(a.name) ?? ordre.size) - (ordre.get(b.name) ?? ordre.size)
      || a.name.localeCompare(b.name, 'fr', { sensitivity: 'variant' }));

  if (fichiers.length === 0) {
    throw new Error('Aucun PDF ni aucune image prise en charge dans le dépôt de test.');
  }
  const lignes: Ligne[] = [];
  const nomsVus = new Set<string>();
  const originaux = new Map<string, Ligne>();

  for (const fichier of fichiers) {
    const nom = fichier.name;
    const { prefixe, nomOriginal, secondeReception, chemin } = identifierSource(depot, fichier);
    const reference = secondeReception ?? prefixe;
    const identifiant = JSON.stringify([reference, nomOriginal]);
    if (nomsVus.has(identifiant)) {
      throw new Error('Nom de réception ambigu dans le dépôt : ' + nom);
    }
    nomsVus.add(identifiant);
    const reception = registre.get(prefixe);
    const piece = reception?.pieces.get(nomOriginal);
    const contenu = await readFile(join(fichier.parentPath, nom));
    const empreinte = createHash('sha256').update(contenu).digest('hex');
    const ligne: Ligne = {
      reception: reference,
      mandat: reception?.mandat.id ?? '',
      source_simulee: piece?.source ?? nom,
      fichier_original: nomOriginal,
      categorie_fiscale: '',
      piece_numero: '',
      decision: 'À vérifier',
      doublon_de: '',
      fichier_kdrive: secondeReception ? chemin : nom,
      dossier_cible: '',
      nom_cible: '',
    };
    lignes.push(ligne);

    if (!reception) continue;
    if (piece) {
      const temoin = await readFile(join(dossier, 'receptions', prefixe, nomOriginal));
      if (!contenu.equals(temoin)) continue;
    }

    const cle = reception.mandat.id + '/' + empreinte;
    const original = originaux.get(cle);
    const referenceOriginale = original ? original.reception + '/' + original.source_simulee : '';
    if (piece?.renvoi && piece.renvoi.origine !== referenceOriginale) continue;

    if (original) {
      ligne.decision = 'Doublon à vérifier';
      ligne.doublon_de = referenceOriginale;
      ligne.categorie_fiscale = original.categorie_fiscale;
      ligne.piece_numero = original.piece_numero;
      if (piece?.renvoi) {
        ligne.dossier_cible = reception.mandat.dossier + '/03_Non_Retenu_Inutile';
        ligne.nom_cible = '99_Inutile_Doublon_' + piece.renvoi.libelle + '_Piece_' + ligne.piece_numero + '.pdf';
      }
      continue;
    }

    originaux.set(cle, ligne);
    if (!piece?.numero) continue;

    ligne.categorie_fiscale = piece.categorie;
    ligne.piece_numero = piece.numero;
    ligne.decision = 'À traiter après validation';
    ligne.dossier_cible = reception.mandat.dossier + '/01_A_Traiter';
    ligne.nom_cible = [piece.categorie, piece.libelle, 'Piece', ligne.piece_numero].join('_') + '.pdf';
  }

  return { lignes, fichiers };
}

const dossier = import.meta.dirname;
const destination = join(dossier, 'inventaire-genere.csv');
const temporaire = destination + '.tmp';
const verrou = createServer((connexion) => connexion.destroy());
const identifiant = createHash('sha256').update(dossier).digest('hex').slice(0, 24);
const canal = process.platform === 'win32'
  ? String.raw`\\.\pipe\pfister-vaud-` + identifiant
  : process.platform === 'linux' ? '\0pfister-vaud-' + identifiant : join(tmpdir(), 'pfister-vaud-' + identifiant + '.sock');

try {
  await new Promise<void>((resolve, reject) => {
    verrou.once('error', reject);
    verrou.listen(canal, resolve);
  });
  const [mode, racineDrive] = process.argv.slice(2);
  const synchronise = mode === '--classer-kdrive-test';
  if (synchronise && !racineDrive) throw new Error('Indiquer le dossier kDrive synchronisé.');
  const depot = synchronise ? join(racineDrive, 'pilote-vaud-test') : join(dossier, 'depot-kdrive');
  const { lignes, fichiers } = await construireInventaire(depot);
  const csv = [ligneCsv(colonnes), ...lignes.map((ligne) => ligneCsv(colonnes.map((colonne) => ligne[colonne])))];
  // Le BOM UTF-8 conserve les accents lors de l’ouverture du CSV dans Excel.
  if (mode === '--classer-local' || synchronise) {
    const attendu = await readFile(join(dossier, 'inventaire-attendu.csv'), 'utf8');
    const reference = attendu.replace(/^\uFEFF/, '').trimEnd().split(/\r?\n/);
    if (reference[0] !== csv[0]) {
      throw new Error('Le lot diffère du jeu fictif validé. Vérifier les pièces et leur numérotation.');
    }
    const cible = synchronise ? join(racineDrive, 'CLASSEMENT_VAUD_AUTO_TEST') : join(dossier, 'classement-local');
    const copies = new Map<string, Buffer>();
    for (const [i, ligne] of lignes.entries()) {
      const fichier = fichiers[i];
      const source = identifierSource(depot, fichier);
      const piece = registre.get(source.prefixe)?.pieces.get(source.nomOriginal);
      const renvoiConfirme = source.secondeReception && piece?.numero
        && ligne.doublon_de === source.prefixe + '/' + piece.source
        && ligne.decision === 'Doublon à vérifier';
      const ligneKit = { ...ligne, reception: source.prefixe, fichier_kdrive: fichier.name };
      if (!renvoiConfirme && !reference.includes(ligneCsv(colonnes.map((colonne) => ligneKit[colonne])))) {
        throw new Error('Le lot diffère du jeu fictif validé : ' + ligne.fichier_kdrive);
      }
      const contenu = await readFile(join(fichiers[i].parentPath, fichiers[i].name));
      const original = await readFile(join(dossier, 'receptions', source.prefixe, ligne.fichier_original));
      if (!contenu.equals(original)) throw new Error('Pièce différente du kit : ' + ligne.fichier_kdrive);
      if (renvoiConfirme) continue;
      copies.set(join(ligne.dossier_cible, ligne.nom_cible), contenu);
    }

    await mkdir(cible, { recursive: true });
    for (const fichier of await readdir(cible, { recursive: true, withFileTypes: true })) {
      if (!fichier.isFile() || !/\.pdf$/i.test(fichier.name)) continue;
      const chemin = join(fichier.parentPath, fichier.name);
      const cle = relative(cible, chemin);
      // Les déclarations finales sont archivées par le gestionnaire dans ce dossier réservé.
      if (cle.replaceAll('\\', '/').split('/')[3] === '04_Declaration_Finale') continue;
      const contenu = copies.get(cle);
      if (!contenu || !(await readFile(chemin)).equals(contenu)) {
        throw new Error('Copie existante différente ou source absente : ' + cle);
      }
      copies.delete(cle);
    }
    for (const [cle, contenu] of copies) {
      const chemin = join(cible, cle);
      await mkdir(dirname(chemin), { recursive: true });
      // Après interruption, réécrire le temporaire avant de publier la copie.
      await writeFile(chemin + '.pfister.tmp', contenu);
      await rename(chemin + '.pfister.tmp', chemin);
    }
    console.log('Classement local vérifié : ' + cible);
  }

  await writeFile(temporaire, '\uFEFF' + csv.join('\r\n') + '\r\n', 'utf8');
  await rename(temporaire, destination);

  const receptions = new Set(lignes.filter((ligne) => ligne.mandat).map((ligne) => ligne.reception));
  const doublons = lignes.filter((ligne) => ligne.doublon_de).length;
  const aVerifier = lignes.filter((ligne) => ligne.decision === 'À vérifier').length;
  console.log(`${lignes.length} entrées, ${receptions.size} réceptions reconnues, ${doublons} doublon(s) et ${aVerifier} entrée(s) sans décision proposée.`);
  console.log(destination);
} catch (erreur) {
  console.error(erreur instanceof Error ? erreur.message : String(erreur));
  process.exitCode = 1;
} finally {
  if (verrou.listening) {
    try {
      await rm(temporaire, { force: true });
    } finally {
      verrou.close();
    }
  }
}
