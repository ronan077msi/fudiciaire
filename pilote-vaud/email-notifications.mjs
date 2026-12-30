import nodemailer from 'nodemailer';

const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

function configurationEmail() {
  const host = process.env.PFISTER_SMTP_HOST?.trim();
  if (!host) return null;

  const from = process.env.PFISTER_EMAIL_FROM?.trim();
  const to = process.env.PFISTER_EMAIL_NOTIFY_TO?.trim();
  const user = process.env.PFISTER_SMTP_USER?.trim();
  const pass = process.env.PFISTER_SMTP_PASS;
  const port = Number(process.env.PFISTER_SMTP_PORT || 587);
  const secureValue = process.env.PFISTER_SMTP_SECURE?.trim().toLowerCase();

  if (!from || !to) throw new Error('PFISTER_EMAIL_FROM et PFISTER_EMAIL_NOTIFY_TO sont requis avec SMTP.');
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PFISTER_SMTP_PORT est invalide.');
  if ((user && !pass) || (!user && pass)) throw new Error('PFISTER_SMTP_USER et PFISTER_SMTP_PASS doivent être définis ensemble.');
  if (secureValue && !['true', 'false'].includes(secureValue)) throw new Error('PFISTER_SMTP_SECURE doit valoir true ou false.');

  const secure = secureValue ? secureValue === 'true' : port === 465;
  const transport = nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: !secure,
    ...(user ? { auth: { user, pass } } : {}),
    connectionTimeout: 10_000,
    greetingTimeout: 8_000,
    socketTimeout: 20_000,
  });

  return { from, to, transport };
}

export function creerNotificationsEmail(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS notifications_email (
    piece TEXT PRIMARY KEY,
    compte TEXT NOT NULL,
    dossier TEXT NOT NULL,
    mandat TEXT NOT NULL,
    annee TEXT NOT NULL,
    cree_le TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    essais INTEGER NOT NULL DEFAULT 0,
    prochain_essai INTEGER NOT NULL DEFAULT 0,
    envoye_le TEXT
  )`);

  const config = configurationEmail();
  if (!config) {
    console.info('Notifications e-mail désactivées : PFISTER_SMTP_HOST n’est pas configuré.');
    return {
      enregistrerDepot() {},
      async traiter() {},
    };
  }

  let envoiEnCours = false;
  const libellesCompte = { alpha: 'Alpha', beta: 'Bêta' };
  const attenteMs = essais => Math.min(60_000 * (2 ** Math.min(Math.max(essais - 1, 0), 6)), 60 * 60_000);

  const enregistrerDepot = ({ piece, compte, dossier, mandat, annee }) => {
    db.prepare(`INSERT OR IGNORE INTO notifications_email (piece,compte,dossier,mandat,annee)
      VALUES (?,?,?,?,?)`).run(piece, compte, dossier, mandat, String(annee));
  };

  const traiter = async () => {
    if (envoiEnCours) return;
    envoiEnCours = true;
    try {
      while (true) {
        const notification = db.prepare(`SELECT piece,compte,dossier,mandat,annee,essais
          FROM notifications_email WHERE envoye_le IS NULL AND prochain_essai<=?
          ORDER BY cree_le,piece LIMIT 1`).get(Date.now());
        if (!notification) break;

        const compte = libellesCompte[notification.compte] ?? notification.compte;
        const titre = `Nouveau dépôt client — ${notification.mandat} — ${notification.annee}`;
        const lignes = [
          'Une nouvelle pièce a été déposée dans le portail client.',
          '',
          `Compte : ${compte}`,
          `Dossier : ${notification.dossier}`,
          `Mandat : ${notification.mandat}`,
          `Année : ${notification.annee}`,
          '',
          'Ouvrez la file du gestionnaire pour examiner la pièce.',
        ];
        const texte = lignes.join('\n');
        const html = `<p>Une nouvelle pièce a été déposée dans le portail client.</p><ul>
          <li><strong>Compte :</strong> ${escapeHtml(compte)}</li>
          <li><strong>Dossier :</strong> ${escapeHtml(notification.dossier)}</li>
          <li><strong>Mandat :</strong> ${escapeHtml(notification.mandat)}</li>
          <li><strong>Année :</strong> ${escapeHtml(notification.annee)}</li>
          </ul><p>Ouvrez la file du gestionnaire pour examiner la pièce.</p>`;

        try {
          await config.transport.sendMail({ from: config.from, to: config.to, subject: titre, text: texte, html });
          db.prepare('UPDATE notifications_email SET envoye_le=CURRENT_TIMESTAMP WHERE piece=?').run(notification.piece);
        } catch (error) {
          const essais = notification.essais + 1;
          const prochainEssai = Date.now() + attenteMs(essais);
          db.prepare('UPDATE notifications_email SET essais=?,prochain_essai=? WHERE piece=?')
            .run(essais, prochainEssai, notification.piece);
          console.warn(`Échec de notification e-mail pour ${notification.piece} (essai ${essais}, ${error.code || 'smtp_error'}).`);
          break;
        }
      }
    } finally {
      envoiEnCours = false;
    }
  };

  const traiterAvecJournal = () => {
    void traiter().catch(error => console.error(`Erreur de la file e-mail (${error.code || 'sqlite_error'}).`));
  };
  const interval = setInterval(traiterAvecJournal, 30_000);
  interval.unref();
  traiterAvecJournal();

  return { enregistrerDepot, traiter: traiterAvecJournal };
}
