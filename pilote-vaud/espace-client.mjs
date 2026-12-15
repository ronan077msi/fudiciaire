import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { createHash, randomBytes } from 'node:crypto';
import { mkdir, readFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { declarations, preparerDeclarations } from './declarations.mjs';

const dir = process.env.PFISTER_PILOTE_DIR || join(homedir(), '.pfister-pilote-vaud');
await mkdir(dir, { recursive: true });
const db = new DatabaseSync(join(dir, 'verification.sqlite'));
preparerDeclarations(db);
db.exec(`PRAGMA busy_timeout=5000;
  CREATE TABLE IF NOT EXISTS acces_client (
    compte TEXT NOT NULL, dossier TEXT NOT NULL, PRIMARY KEY(compte,dossier)
  );
  CREATE TABLE IF NOT EXISTS invitations_client (
    compte TEXT PRIMARY KEY, empreinte TEXT NOT NULL UNIQUE, expiration INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions_client (
    empreinte TEXT PRIMARY KEY, compte TEXT NOT NULL, expiration INTEGER NOT NULL
  );`);
const empreinte = valeur => createHash('sha256').update(valeur).digest('hex');
const comptes = new Map([['alpha', 'Alpha'], ['beta', 'Bêta']]);
const [commande, compte] = process.argv.slice(2);

if (commande) {
  if (!['inviter', 'revoquer'].includes(commande) || !comptes.has(compte)) {
    throw new Error('Utilisation : inviter ou revoquer, puis alpha ou beta.');
  }
  const code = randomBytes(24).toString('base64url');
  db.exec('BEGIN IMMEDIATE');
  try {
    db.prepare('DELETE FROM invitations_client WHERE compte=?').run(compte);
    db.prepare('DELETE FROM sessions_client WHERE compte=?').run(compte);
    db.prepare('DELETE FROM acces_client WHERE compte=?').run(compte);
    if (commande === 'inviter') {
      for (const [id, declaration] of declarations) {
        if (declaration.mandat === compte) db.prepare('INSERT INTO acces_client VALUES (?,?)').run(compte, id);
      }
      db.prepare('INSERT INTO invitations_client VALUES (?,?,?)').run(compte, empreinte(code), Date.now() + 15 * 60_000);
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
  console.log(commande === 'inviter' ? 'Code à usage unique pour ' + comptes.get(compte) + ' (15 minutes) : ' + code : 'Accès révoqué.');
  db.close();
} else {
  const cookieName = 'pfister_client_pilote';
  const connexion = `<form method="post" action="/connexion"><label>Code reçu du cabinet
    <input name="code" required autocomplete="one-time-code"></label><button>Se connecter</button></form>`;
  const server = createServer(async (req, res) => {
    const now = Date.now();
    const host = '127.0.0.1:' + server.address().port;
    const page = (status, title, content = '') => {
      res.writeHead(status, {'Content-Type':'text/html; charset=utf-8'});
      res.end(`<!doctype html><html lang="fr-CH"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
        <title>${title} · Fiduciaire Pfister</title><style>body{font:1rem/1.55 system-ui,sans-serif;color:#30292a;background:#faf8f5;margin:0}main{max-width:40rem;margin:auto;padding:2rem 1rem}a{color:#70273d}form{margin:1rem 0}input,button{font:inherit;padding:.5rem}input{display:block;margin:.5rem 0}button{color:white;background:#602539;border:0;border-radius:.3rem;cursor:pointer}</style>
        <main><header>Fiduciaire Pfister · Espace client fictif</header><h1>${title}</h1>${content}</main></html>`);
    };
    const redirect = () => res.writeHead(303, {Location:'/'}).end();
    res.setHeader('Cache-Control','no-store');
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy','same-origin');
    try {
      if (req.headers.host !== host) return page(403,'Adresse locale requise');
      const path = new URL(req.url, 'http://' + host).pathname;
      if (req.method === 'POST' && req.headers.origin !== 'http://' + host) return page(403,'Origine locale requise');
      const token = (req.headers.cookie || '').split(';').map(c => c.trim()).find(c => c.startsWith(cookieName + '='))?.slice(cookieName.length + 1);
      const sessionId = empreinte(token || '');
      if (path === '/connexion' && req.method === 'POST') {
        let body = '';
        for await (const chunk of req) {
          body += chunk;
          if (body.length > 512) return page(413,'Formulaire trop long');
        }
        const code = new URLSearchParams(body).get('code')?.trim() || '';
        const session = randomBytes(32).toString('base64url');
        db.exec('BEGIN IMMEDIATE');
        try {
          const invite = db.prepare('DELETE FROM invitations_client WHERE empreinte=? AND expiration>? RETURNING compte').get(empreinte(code), Date.now());
          if (!invite) { db.exec('ROLLBACK'); return page(401,'Code invalide ou expiré',connexion); }
          db.prepare('DELETE FROM sessions_client WHERE expiration<=? OR empreinte=?').run(now,sessionId);
          db.prepare('INSERT INTO sessions_client VALUES (?,?,?)').run(empreinte(session),invite.compte,now+3600_000);
          db.exec('COMMIT');
        } catch (err) { db.exec('ROLLBACK'); throw err; }
        res.setHeader('Set-Cookie',cookieName + '=' + session + '; Path=/; HttpOnly; SameSite=Strict; Max-Age=3600');
        return redirect();
      }
      if (path === '/deconnexion' && req.method === 'POST') {
        db.prepare('DELETE FROM sessions_client WHERE empreinte=?').run(sessionId);
        res.setHeader('Set-Cookie',cookieName + '=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0');
        return redirect();
      }
      if (req.method !== 'GET') return page(405,'Méthode indisponible');
      const session = db.prepare('SELECT compte FROM sessions_client WHERE empreinte=? AND expiration>?').get(sessionId,now);
      if (!session) return page(path === '/' ? 200 : 401,'Connexion',connexion);
      const autorises = db.prepare('SELECT dossier FROM acces_client WHERE compte=? ORDER BY dossier').all(session.compte);
      if (path === '/') {
        const liens = autorises.filter(a=>declarations.has(a.dossier)).map(a=>
          `<li><a href="/dossiers/${a.dossier}">${declarations.get(a.dossier).titre}</a></li>`).join('');
        return page(200,'Mes dossiers', (liens ? '<ul>'+liens+'</ul>' : '<p>Aucun dossier accessible.</p>') +
          '<form method="post" action="/deconnexion"><button>Se déconnecter</button></form>');
      }
      const dossier = autorises.find(a=>path === '/dossiers/' + a.dossier || path.startsWith('/dossiers/'+a.dossier+'/'));
      if (!dossier || !declarations.has(dossier.dossier)) return page(404,'Page introuvable');
      const publication = db.prepare('SELECT version FROM publications WHERE dossier=?').get(dossier.dossier);
      const root = '/dossiers/'+dossier.dossier;
      const lien = publication && root+'/'+publication.version+'.pdf';
      if (path !== root) {
        if (path !== lien) return page(404,'Document indisponible');
        const contenu = await readFile(new URL('./essais-lecture/declaration-'+publication.version+'.pdf',import.meta.url));
        res.writeHead(200,{'Content-Type':'application/pdf'}).end(contenu);
        return;
      }
      return page(200,declarations.get(dossier.dossier).titre,(lien ? '<p><a href="'+lien+'">Télécharger la déclaration publiée</a></p>' : '<p>Aucun document publié.</p>')+'<a href="/">Mes dossiers</a>');
    } catch (err) {
      console.error(err.message);
      if (!res.headersSent) page(500,'Espace temporairement indisponible');
    }
  });
  server.listen(Number(process.env.PFISTER_CLIENT_PORT || 4179),'127.0.0.1',()=>console.log('Espace client : http://127.0.0.1:'+server.address().port));
}
