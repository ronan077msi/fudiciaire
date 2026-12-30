import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { mkdir, readFile } from 'node:fs/promises';
import { statfsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { declarations, preparerDeclarations } from './declarations.mjs';
import { preparerImport } from './importer-inventaire.mjs';
import { preparerWorkflowClient } from './workflow-client.mjs';
import { preparerAgentDocuments, ajouterAuTraitement, demarrerAgentDocuments } from './agent-documents.mjs';
import { creerNotificationsEmail } from './email-notifications.mjs';

const dir = process.env.PFISTER_PILOTE_DIR || join(homedir(), '.pfister-pilote-vaud');
const reserveMio = Number(process.env.PFISTER_RESERVE_DISQUE_MIO ?? 256);
if (!Number.isSafeInteger(reserveMio) || reserveMio < 0) throw new Error('Réserve disque invalide');
await mkdir(dir, { recursive: true });
const db = new DatabaseSync(join(dir, 'verification.sqlite'));
db.exec('PRAGMA busy_timeout=5000');
preparerDeclarations(db);
preparerImport(db);
preparerWorkflowClient(db);
preparerAgentDocuments(db);
const notificationsEmail = creerNotificationsEmail(db);
db.exec(`CREATE TABLE IF NOT EXISTS acces_client (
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
  demarrerAgentDocuments(db);
  const cookieName = 'pfister_client_pilote';
  const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const nomPiece = value => decodeURIComponent(value || '').replace(/[\\/\x00-\x1f\x7f]/g, '_').trim().slice(0, 180);
  const types = new Map([
    ['application/pdf', { extension: 'pdf', mime: 'application/pdf' }],
    ['image/jpeg', { extension: 'jpg', mime: 'image/jpeg' }],
    ['image/png', { extension: 'png', mime: 'image/png' }],
    ['image/webp', { extension: 'webp', mime: 'image/webp' }],
  ]);
  const maxBytes = 10_000_000;
  const codeMandat = compte => compte === 'alpha' ? 'VD-2026-TEST-A' : 'VD-2026-TEST-B';
  const statutAgent = statut => ({
    en_attente: ['Dans la file de traitement', 'pending'],
    en_cours: ['Analyse automatique en cours', 'pending'],
    termine: ['Analyse terminée · contrôle du cabinet en attente', 'ready'],
    a_verifier: ['Analyse à vérifier par le cabinet', 'attention'],
  }[statut] || ['Réception enregistrée', 'pending']);
  const tokenPage = `<form method="post" action="/connexion"><label>Code d’accès fourni par le cabinet
    <input name="code" required autocomplete="one-time-code"></label><button class="primary">Ouvrir mon espace</button></form>
    <p class="muted">Utilisez uniquement les codes fictifs du pilote local.</p>`;
  const server = createServer(async (req, res) => {
    const now = Date.now();
    const host = '127.0.0.1:' + server.address().port;
    const page = (status, title, content = '') => send(status, `<!doctype html><html lang="fr-CH"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <meta name="robots" content="noindex,nofollow"><title>${escape(title)} · Fiduciaire Pfister</title><style>
      :root{color-scheme:light;--bg:#f6f4f1;--surface:#fff;--ink:#292526;--muted:#6e6867;--line:#e5dfda;--accent:#70283d;--accent-dark:#4b1724;--success:#176b4a;--soft:#f1e9e8;--focus:#bf8c43;--radius:16px}
      *{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}header{background:var(--accent-dark);color:#fff}header>div,main,footer{width:min(100% - 32px,960px);margin:auto}.bar{min-height:68px;display:flex;align-items:center;justify-content:space-between;gap:16px}.brand{font-weight:700;letter-spacing:.01em}.bar a{color:#fff}main{padding-block:36px 64px}.eyebrow{color:var(--accent);font-size:.8rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase}h1{font-size:clamp(1.8rem,4vw,2.5rem);line-height:1.15;margin:.35rem 0 .5rem}h2{font-size:1.15rem;line-height:1.3;margin:0 0 12px}p{margin:.4rem 0 1rem}.muted,small{color:var(--muted)}a{color:var(--accent)}.panel{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:24px;margin:20px 0;box-shadow:0 8px 24px #32251a0a}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:16px}.case{display:flex;flex-direction:column;justify-content:space-between;gap:16px}.file-list{list-style:none;padding:0;margin:0}.file-list li{display:flex;justify-content:space-between;gap:18px;padding:14px 0;border-top:1px solid var(--line)}.status{font-size:.875rem;font-weight:650;color:var(--success)}.agent-status{display:inline-block;margin-top:5px;padding:2px 9px;border-radius:999px;background:#f4eddf;color:#694914;font-size:.8rem;font-weight:650}.agent-status[data-tone="ready"]{background:#eaf3ed;color:var(--success)}.agent-status[data-tone="attention"]{background:#fae9e7;color:#9f2525}label{display:block;font-weight:600;margin:12px 0 6px}input,button{font:inherit}input[type=file],input[type=text],input:not([type]){display:block;width:100%;padding:12px;border:1px solid #bdb4ae;border-radius:10px;background:#fff}button,.button{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:10px 16px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--accent-dark);font-weight:650;text-decoration:none;cursor:pointer}.primary{background:var(--accent);border-color:var(--accent);color:#fff}.primary:hover{background:var(--accent-dark)}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid var(--focus);outline-offset:3px}.notice{padding:12px 14px;border-radius:10px;background:var(--soft)}[role=alert]{color:#9f2525}.footer{padding:24px 0;color:var(--muted);font-size:.875rem;border-top:1px solid var(--line)}form{margin:0}form.inline{display:inline}.actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}@media(max-width:600px){main{padding-top:24px}.panel{padding:18px}.file-list li{display:block}.bar{min-height:60px}}
      </style></head><body><header><div class="bar"><span class="brand">Fiduciaire Pfister · Pilote local</span><span>Documents fictifs uniquement</span></div></header><main><p class="eyebrow">Espace client de test</p><h1>${escape(title)}</h1>${content}</main><footer class="footer"><div>Version locale de recette · Aucun document réel</div></footer></body></html>`, 'text/html; charset=utf-8');
    const send = (status, body, type = 'text/html; charset=utf-8', extra = {}) => {
      res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...extra });
      res.end(body);
    };
    const redirect = () => res.writeHead(303, {Location:'/'}).end();
    res.setHeader('Cache-Control','no-store');
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Content-Security-Policy', "frame-ancestors 'none'; base-uri 'none'; form-action 'self'");
    try {
      if (req.headers.host !== host) return page(403,'Adresse locale requise');
      const url = new URL(req.url, 'http://' + host);
      const path = url.pathname;
      if (req.method === 'GET' && path === '/health') {
        const origin = req.headers.origin || '';
        const cors = /^http:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?$/.test(origin)
          ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' }
          : {};
        return send(200, 'Pilote local prêt.', 'text/plain; charset=utf-8', cors);
      }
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
          if (!invite) { db.exec('ROLLBACK'); return page(401,'Code invalide ou expiré',tokenPage); }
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
      const session = db.prepare('SELECT compte FROM sessions_client WHERE empreinte=? AND expiration>?').get(sessionId,now);
      if (!session) return page(path === '/' ? 200 : 401,'Connexion',tokenPage);
      const autorises = db.prepare('SELECT dossier FROM acces_client WHERE compte=? ORDER BY dossier').all(session.compte);
      if (req.method === 'GET' && path === '/') {
        const liens = autorises.filter(a=>declarations.has(a.dossier)).map(a=>
          `<article class="panel case"><div><h2>${escape(declarations.get(a.dossier).titre)}</h2><p class="muted">Dossier de démonstration · pièces fictives</p></div><a class="button" href="/dossiers/${a.dossier}">Consulter le dossier</a></article>`).join('');
        return page(200,'Mes dossiers', `<p class="muted">Consultez le suivi, déposez vos pièces de test et retrouvez les documents publiés par le cabinet.</p><div class="grid">${liens || '<p>Aucun dossier autorisé.</p>'}</div>` +
          '<form method="post" action="/deconnexion"><button>Se déconnecter</button></form>');
      }
      const downloadMatch = /^\/pieces\/([a-f0-9-]+)$/.exec(path);
      if (req.method === 'GET' && downloadMatch) {
        const row = db.prepare(`SELECT p.nom,p.contenu,p.empreinte,u.mime FROM pieces_importees p
          JOIN uploads_client u ON u.piece=p.id JOIN publications_pieces pub ON pub.piece=p.id
          WHERE p.id=? AND u.compte=?`).get(downloadMatch[1], session.compte);
        if (!row) return page(404,'Document indisponible');
        const name = encodeURIComponent(row.nom).replace(/['()]/g, escapeChar => '%' + escapeChar.charCodeAt(0).toString(16).toUpperCase());
        return send(200, Buffer.from(row.contenu), row.mime, { 'Content-Disposition': `attachment; filename="document"; filename*=UTF-8''${name}` });
      }
      const routeMatch = /^\/dossiers\/([a-z]+-\d{4})(?:\/(depot|etat))?$/.exec(path);
      if (!routeMatch) return page(404,'Page introuvable');
      const [, dossierId, action] = routeMatch;
      const autorise = autorises.some(a => a.dossier === dossierId);
      const declaration = declarations.get(dossierId);
      if (!autorise || !declaration || declaration.mandat !== session.compte) return page(404,'Page introuvable');
      const mandat = codeMandat(session.compte);
      const annee = dossierId.slice(-4);
      if (action === 'etat') {
        if (req.method !== 'GET') return page(405,'Méthode indisponible');
        const etats = db.prepare(`SELECT p.id,t.statut FROM uploads_client u
          JOIN pieces_importees p ON p.id=u.piece
          LEFT JOIN traitements_documents t ON t.piece=p.id
          WHERE u.compte=? AND u.dossier=?`).all(session.compte,dossierId);
        return send(200, JSON.stringify({ pieces: etats.map(row => {
          const [label, tone] = statutAgent(row.statut);
          return { id: row.id, etat: row.statut || 'en_attente', label, tone };
        }) }), 'application/json; charset=utf-8');
      }
      if (action === 'depot') {
        if (req.method !== 'POST') return page(405,'Méthode indisponible');
        const uploadId = String(req.headers['x-upload-id'] || '');
        if (!/^[a-f0-9-]{36}$/.test(uploadId)) return page(400,'Référence de dépôt invalide');
        const type = types.get(String(req.headers['content-type'] || '').split(';')[0].toLowerCase());
        const nom = nomPiece(req.headers['x-file-name']);
        const extension = nom?.split('.').at(-1)?.toLowerCase();
        const extensionAttendue = extension === 'jpeg' ? 'jpg' : extension;
        if (!type || !nom.includes('.') || type.extension !== extensionAttendue) return page(415,'Format ou nom de fichier non accepté');
        if (Number(req.headers['content-length'] || 0) > maxBytes) return page(413,'Fichier supérieur à 10 Mo');
        const chunks = [];
        let bytes = 0;
        for await (const chunk of req) {
          bytes += chunk.length;
          if (bytes > maxBytes) return page(413,'Fichier supérieur à 10 Mo');
          chunks.push(chunk);
        }
        const contenu = Buffer.concat(chunks);
        const signature = type.mime === 'application/pdf' ? contenu.subarray(0,5).toString() === '%PDF-'
          : type.mime === 'image/jpeg' ? contenu[0] === 0xff && contenu[1] === 0xd8 && contenu[2] === 0xff
            : type.mime === 'image/png' ? contenu.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))
              : contenu.subarray(0,4).toString() === 'RIFF' && contenu.subarray(8,12).toString() === 'WEBP';
        if (!bytes || !signature) return page(415,'Le contenu ne correspond pas au format annoncé');
        const empreinteFichier = createHash('sha256').update(contenu).digest('hex');
        const previous = db.prepare(`SELECT p.empreinte,u.compte FROM uploads_client u JOIN pieces_importees p ON p.id=u.piece WHERE u.upload_id=?`).get(uploadId);
        if (previous) {
          if (previous.compte !== session.compte || previous.empreinte !== empreinteFichier) return page(409,'Cette référence de dépôt a déjà été utilisée');
          return send(200, JSON.stringify({ received: true, duplicate: true, name: nom }), 'application/json; charset=utf-8');
        }
        const piece = randomUUID();
        const reception = `${mandat}-${randomUUID()}`;
        const chemin = `portail/${session.compte}/${annee}/${nom}`;
        db.exec('BEGIN IMMEDIATE');
        try {
          const disque = statfsSync(dir, { bigint: true });
          if (disque.bavail * disque.bsize < BigInt(reserveMio) * 1048576n + BigInt(bytes) * 2n) {
            db.exec('ROLLBACK');
            return page(507,'Espace de stockage insuffisant. Dépôt à réessayer ultérieurement.');
          }
          db.prepare('INSERT INTO pieces_importees VALUES (?,?,?,?,?,?,?,?)').run(piece,nom,reception,mandat,'PORTAIL:' + uploadId,chemin,empreinteFichier,contenu);
          db.prepare('INSERT INTO uploads_client (piece,compte,dossier,annee,mime,upload_id) VALUES (?,?,?,?,?,?)')
            .run(piece,session.compte,dossierId,annee,type.mime,uploadId);
          ajouterAuTraitement(db, piece, type.mime);
          notificationsEmail.enregistrerDepot({ piece, compte: session.compte, dossier: dossierId, mandat, annee });
          db.exec('COMMIT');
        } catch (err) {
          if (db.isTransaction) db.exec('ROLLBACK');
          if ((err.errcode & 255) === 13 || err.code === 'ENOSPC') return page(507,'Stockage plein. Dépôt à réessayer ultérieurement.');
          throw err;
        }
        void notificationsEmail.traiter();
        return send(201, JSON.stringify({ received: true, duplicate: false, name: nom }), 'application/json; charset=utf-8');
      }
      if (req.method !== 'GET') return page(405,'Méthode indisponible');
      const pieces = db.prepare(`SELECT p.id,p.nom,u.date_utc,t.statut AS traitement,
        CASE WHEN pub.piece IS NOT NULL THEN 'Disponible' ELSE 'Reçu par le cabinet' END AS etat
        FROM uploads_client u JOIN pieces_importees p ON p.id=u.piece
        LEFT JOIN traitements_documents t ON t.piece=p.id
        LEFT JOIN publications_pieces pub ON pub.piece=u.piece
        WHERE u.compte=? AND u.dossier=? ORDER BY u.date_utc DESC,p.nom`).all(session.compte,dossierId);
      const docs = pieces.length ? `<ul class="file-list">${pieces.map(p => {
        const agent = statutAgent(p.traitement);
        return `<li data-agent-piece="${escape(p.id)}" data-agent-state="${escape(p.traitement || 'en_attente')}"><span><strong>${escape(p.nom)}</strong><br><small>Déposé le ${escape(p.date_utc)} · <span class="status">${escape(p.etat)}</span></small><br><span class="agent-status" data-tone="${agent[1]}" data-agent-status role="status" aria-live="polite">${escape(agent[0])}</span></span>${p.etat === 'Disponible' ? `<a class="button" href="/pieces/${p.id}">Télécharger</a>` : '<span class="muted">Après validation du cabinet</span>'}</li>`;
      }).join('')}</ul>` : '<p class="muted">Aucune pièce déposée pour ce dossier. Vos fichiers apparaîtront ici après l’envoi.</p>';
      const publication = db.prepare('SELECT version FROM publications WHERE dossier=?').get(dossierId);
      const root = '/dossiers/'+dossierId;
      const lien = publication && root+'/'+publication.version+'.pdf';
      const declarationLink = lien ? `<p class="notice">Une déclaration finale est disponible. <a href="${lien}">Télécharger le PDF</a></p>` : '';
      const form = `<section class="panel"><h2>Déposer une pièce</h2><p class="muted">PDF, JPG, PNG ou WebP · 10 Mo maximum par fichier. Les images sont préparées en PDF pour le cabinet ; votre fichier original est conservé. Chaque pièce est vérifiée avant sa mise à disposition.</p>
        <form id="upload-form" data-endpoint="${root}/depot"><label for="upload-files">Choisir un ou plusieurs fichiers</label>
        <input id="upload-files" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp" required>
        <div class="actions"><button class="primary" type="submit">Envoyer au cabinet</button><a class="button" href="/">Mes dossiers</a></div>
        <p id="upload-status" role="status" aria-live="polite"></p><p id="upload-error" role="alert"></p></form></section>`;
      const script = `<script type="module">
        const form=document.querySelector('#upload-form'),input=document.querySelector('#upload-files'),status=document.querySelector('#upload-status'),error=document.querySelector('#upload-error');
        const allowed=new Map([['pdf','application/pdf'],['jpg','image/jpeg'],['jpeg','image/jpeg'],['png','image/png'],['webp','image/webp']]);
        form.addEventListener('submit',async event=>{event.preventDefault();status.textContent='';error.textContent='';const files=[...input.files];
          if(!files.length){error.textContent='Sélectionnez au moins un fichier.';return;}
          for(const file of files){const ext=file.name.split('.').pop().toLowerCase();if(!allowed.has(ext)||file.type&&file.type!==allowed.get(ext)){error.textContent='Un format de fichier n’est pas accepté.';return;}if(!file.size||file.size>10000000){error.textContent='Chaque fichier doit peser entre 1 octet et 10 Mo.';return;}}
          const button=form.querySelector('button[type=submit]');button.disabled=true;button.textContent='Envoi en cours…';let received=0;
          try{for(const file of files){status.textContent='Envoi '+(received+1)+'/'+files.length+' : '+file.name;const result=await fetch(form.dataset.endpoint,{method:'POST',credentials:'same-origin',headers:{'Content-Type':allowed.get(file.name.split('.').pop().toLowerCase()),'X-File-Name':encodeURIComponent(file.name),'X-Upload-Id':crypto.randomUUID()},body:file});if(!result.ok){const message=await result.text();throw new Error(message.replace(/<[^>]*>/g,' ').trim()||'Le dépôt a échoué.');}received++;}
            status.textContent=received===1?'1 fichier reçu par le cabinet.':received+' fichiers reçus par le cabinet.';input.value='';setTimeout(()=>location.reload(),1400);
          }catch(err){error.textContent=(received?received+' fichier'+(received>1?'s':'')+' reçu'+(received>1?'s':'')+' avant l’échec. ':'')+(err.message||'Connexion interrompue. Réessayez.');}finally{button.disabled=false;button.textContent='Envoyer au cabinet';}
        });
        const pending=()=>[...document.querySelectorAll('[data-agent-state]')].some(row=>['en_attente','en_cours'].includes(row.dataset.agentState));
        async function refreshAgent(){try{const response=await fetch('${root}/etat',{cache:'no-store',credentials:'same-origin'});if(!response.ok)throw new Error();const result=await response.json();for(const piece of result.pieces){const row=[...document.querySelectorAll('[data-agent-piece]')].find(item=>item.dataset.agentPiece===piece.id);if(!row)continue;row.dataset.agentState=piece.etat;const label=row.querySelector('[data-agent-status]');label.textContent=piece.label;label.dataset.tone=piece.tone;}if(pending())setTimeout(refreshAgent,1400);}catch{for(const label of document.querySelectorAll('[data-agent-status]'))label.textContent='État du traitement momentanément indisponible.';}}
        if(pending())setTimeout(refreshAgent,700);
      </script>`;
      return page(200,declaration.titre,`<p class="muted">Dossier privé · année ${annee} · statut : en traitement</p>${declarationLink}${form}<section class="panel"><h2>Pièces déposées</h2>${docs}</section>${script}<p><a href="/">Retour à mes dossiers</a></p>`);
    } catch (err) {
      console.error(err.message);
      if (!res.headersSent) page(500,'Espace temporairement indisponible');
    }
  });
  server.listen(Number(process.env.PFISTER_CLIENT_PORT || 4179),'127.0.0.1',()=>console.log('Espace client : http://127.0.0.1:'+server.address().port));
}
