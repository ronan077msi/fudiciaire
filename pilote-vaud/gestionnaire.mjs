import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { mkdir, readFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { importer, preparerImport } from './importer-inventaire.mjs';
import { gererDeclarations, preparerDeclarations } from './declarations.mjs';
import { preparerWorkflowClient } from './workflow-client.mjs';
import { preparerAgentDocuments, consulterTraitement, lirePdfPrepare } from './agent-documents.mjs';

const storage = process.env.PFISTER_PILOTE_DIR || join(homedir(), '.pfister-pilote-vaud');
await mkdir(storage, { recursive: true });
const db = new DatabaseSync(join(storage, 'verification.sqlite'));
db.exec('PRAGMA busy_timeout=5000');
db.exec(`CREATE TABLE IF NOT EXISTS decisions (
  piece TEXT PRIMARY KEY, dossier TEXT NOT NULL, annee TEXT NOT NULL,
  statut TEXT NOT NULL, motif TEXT NOT NULL, revision INTEGER NOT NULL
)`);

preparerImport(db);
preparerDeclarations(db);
preparerWorkflowClient(db);
preparerAgentDocuments(db);
// Les déclencheurs enregistrent la décision et sa trace dans la même écriture SQLite.
db.exec(`BEGIN IMMEDIATE;
  CREATE TABLE IF NOT EXISTS historique (
    piece TEXT NOT NULL, revision INTEGER NOT NULL, dossier TEXT NOT NULL,
    annee TEXT NOT NULL, statut TEXT NOT NULL, motif TEXT NOT NULL, date_utc TEXT,
    PRIMARY KEY(piece, revision)
  );
  INSERT OR IGNORE INTO historique (piece, revision, dossier, annee, statut, motif)
    SELECT piece, revision, dossier, annee, statut, motif FROM decisions;
  CREATE TRIGGER IF NOT EXISTS historiser_creation AFTER INSERT ON decisions BEGIN
    INSERT INTO historique VALUES (NEW.piece, NEW.revision, NEW.dossier, NEW.annee, NEW.statut, NEW.motif, CURRENT_TIMESTAMP);
  END;
  CREATE TRIGGER IF NOT EXISTS historiser_modification AFTER UPDATE ON decisions BEGIN
    INSERT INTO historique VALUES (NEW.piece, NEW.revision, NEW.dossier, NEW.annee, NEW.statut, NEW.motif, CURRENT_TIMESTAMP);
  END;
  COMMIT;`);
const exemples = new Map([
  ['certificat-2025', ['Certificat de salaire 2025', 'La réception Alpha concerne 2026. Le certificat couvre 2025.']],
  ['certificat-canton-inconnu', ['Certificat au canton indéterminé', 'La réception Alpha concerne Vaud. Le canton indiqué sur la pièce est « ?? ».']],
]);
const dossiers = ['Alpha', 'Bêta'];
function catalogue() {
  const pieces = new Map(exemples);
  for (const row of db.prepare(`SELECT p.id,p.nom,p.reception,p.mandat,p.chemin,p.source,
      u.compte,u.annee AS annee_source,u.mime,u.date_utc
      FROM pieces_importees p LEFT JOIN uploads_client u ON u.piece=p.id ORDER BY p.reception,p.nom,p.id`).all()) {
    pieces.set(row.id, [row.nom, row.chemin, row]);
  }
  return pieces;
}
const annees = ['2026', '2025'];
const statuts = ['À vérifier', 'Rattachement validé'];
const traitee = 'Traitée';
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const estDepotPortail = row => row?.source?.startsWith('PORTAIL:') && Boolean(row.compte);
const decision = (id, row) => db.prepare('SELECT * FROM decisions WHERE piece=?').get(id) ??
  { dossier: row ? ({'VD-2026-TEST-A':'Alpha','VD-2026-TEST-B':'Bêta'}[row.mandat] || '') : 'Alpha',
    annee: row?.annee_source || (row && !row.mandat ? '' : '2026'), statut: 'À vérifier', motif: '', revision: 0 };

function select(name, label, choices, current) {
  return `<label>${label}<select name="${name}">${choices.map(choice =>
    `<option${choice === current ? ' selected' : ''}>${escape(choice)}</option>`).join('')}</select></label>`;
}

function page(title, content) {
  return `<!doctype html><html lang="fr-CH"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · Pilote Vaud</title><style>
*{box-sizing:border-box}body{font:1rem/1.5 system-ui,sans-serif;color:#30292a;background:#faf8f5;margin:0}main{max-width:46rem;margin:auto;padding:2rem 1rem}header{font-weight:600;color:#733343}h1{line-height:1.2}article,form{padding:1.25rem;background:white;border:1px solid #ded5ce;border-radius:.5rem;margin:1rem 0}a{color:#70273d}select,textarea,button{font:inherit;padding:.5rem}label{display:block;margin:1rem 0}select,textarea{display:block;width:100%}button{background:#602539;color:white;border:0;border-radius:.3rem;padding:.65rem 1rem;cursor:pointer}h2{font-size:1.15rem;margin:0}
</style><main><header>Fiduciaire Pfister · Pilote local sur pièces fictives</header><h1>${title}</h1>${content}</main></html>`;
}

function fileForm(id, piece, saved, ocrHtml = '') {
  const [title, description, row] = piece;
  const d = decision(id, row);
  const historique = db.prepare('SELECT * FROM historique WHERE piece=? ORDER BY revision DESC').all(id);
  const depotPortail = estDepotPortail(row);
  const publication = depotPortail ? db.prepare('SELECT date_utc FROM publications_pieces WHERE piece=?').get(id) : null;
  const portalActions = depotPortail ? `<section><h2>Accès client</h2>
    <p>${publication ? 'Document publié le ' + escape(publication.date_utc) + ' UTC.' : 'Document non publié dans l’espace client.'}</p>
    <form method="post" action="/piece/${id}/publication"><input type="hidden" name="revision" value="${d.revision}">
    ${publication ? '<button name="action" value="retirer">Retirer du dossier client</button>' : '<button name="action" value="publier"' + (d.statut === 'Rattachement validé' ? '' : ' disabled') + '>Publier pour le client</button>'}
    </form><p class="muted">La publication est disponible uniquement après validation du rattachement.</p></section>` : '';
  return page(escape(title), `<a href="/">Retour à la file</a>
    ${saved ? '<p role="status">Décision enregistrée.</p>' : ''}
    <p>Réception d’origine · ${row ? escape(row.reception || 'Non identifiée') : 'Alpha, Vaud, 2026'}</p><p>${escape(description || (depotPortail ? 'Pièce déposée par le client dans le dossier fictif.' : ''))}</p>
    ${depotPortail ? `<p>Déposé par ${escape(row.compte)} · année ${escape(row.annee_source)} · ${escape(row.date_utc)}</p>` : ''}
    <a href="/pdf/${id}" target="_blank" rel="noopener">Ouvrir la pièce d’origine</a>${ocrHtml}
    <form method="post" action="/piece/${id}"><input type="hidden" name="revision" value="${d.revision}">
    ${select('dossier', 'Dossier retenu', d.dossier ? dossiers : ['', ...dossiers], d.dossier)}
    ${select('annee', 'Année fiscale', d.annee ? annees : ['', ...annees], d.annee)}
    ${select('statut', 'Décision', d.statut === 'À vérifier' ? statuts : [...statuts, traitee], d.statut)}
    <label>Motif de la décision<textarea name="motif" required maxlength="600" rows="3">${escape(d.motif)}</textarea></label>
    <button>Enregistrer la décision</button></form>${portalActions}
    <section aria-labelledby="historique"><h2 id="historique">Historique des décisions</h2>
    ${historique.length ? '<ol>' + historique.map(h => `<li><strong>${escape(h.statut)}</strong> ·
      ${escape(h.dossier || 'Dossier à identifier')} · ${escape(h.annee || 'Année à vérifier')}
      <br>${escape(h.motif)}<br><small>${h.date_utc ? escape(h.date_utc) + ' UTC' : 'Décision antérieure au journal · date inconnue'}</small></li>`).join('') + '</ol>' : '<p>Aucune décision enregistrée.</p>'}</section>${depotPortail ? scriptAgent() : ''}`);
}

function panneauAgent(id) {
  const result = consulterTraitement(db, id);
  if (!result) return `<section id="agent-panel" data-agent-piece="${escape(id)}" data-agent-state="en_attente"><h2>Agent local de documents</h2><p id="agent-status" role="status" aria-live="polite">En attente de l’agent local.</p><p id="agent-meta"><small>Le résultat apparaîtra ici dès que l’agent aura pris la pièce.</small></p><a id="agent-pdf" hidden target="_blank" rel="noopener">Ouvrir le PDF préparé par l’agent</a><details id="agent-text" hidden><summary>Afficher le texte reconnu</summary><pre id="agent-text-content" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre></details></section>`;
  let pages = [];
  try { pages = JSON.parse(result.pages_json); } catch {}
  const text = pages.map(page => `Page ${page.page}\n${page.text || ''}`).join('\n\n');
  const clipped = text.length > 30_000;
  const status = messageAgent(result);
  const conversion = result.conversion ? ` · ${result.conversion}` : '';
  const pdf = result.pdf ? `<a id="agent-pdf" href="/pdf-converti/${id}" target="_blank" rel="noopener">Ouvrir le PDF préparé par l’agent</a>` : '<a id="agent-pdf" hidden target="_blank" rel="noopener">Ouvrir le PDF préparé par l’agent</a>';
  const details = text ? `<details id="agent-text"><summary>Afficher le texte reconnu</summary><pre id="agent-text-content" style="white-space:pre-wrap;overflow-wrap:anywhere">${escape(text.slice(0, 30_000))}${clipped ? '\n\n[Texte tronqué dans l’interface.]' : ''}</pre></details>` : '<details id="agent-text" hidden><summary>Afficher le texte reconnu</summary><pre id="agent-text-content" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre></details>';
  return `<section id="agent-panel" data-agent-piece="${escape(id)}" data-agent-state="${escape(result.statut)}"><h2>Agent local de documents</h2><p id="agent-status" role="status" aria-live="polite">${escape(status)}</p><p id="agent-meta"><small>Format détecté : ${escape(result.mime_detecte || 'en cours')}${escape(conversion)} · ${escape(result.moteur || 'OCR Windows fr-FR')} · aucun appel à une API externe</small></p>${pdf}${details}</section>`;
}

function messageAgent(result) {
  if (!result) return 'En attente de l’agent local.';
  if (result.statut === 'termine') return 'Analyse terminée ; contrôlez le texte et le PDF avant classement.';
  if (result.statut === 'en_attente') return 'Dans la file de traitement automatique.';
  if (result.statut === 'en_cours') return 'Détection, conversion et lecture en cours.';
  if (result.ocr_statut === 'partial-text') return 'Certaines pages sont sans texte reconnu. Contrôlez le document original.';
  return result.erreur || (result.ocr_statut === 'no-text-detected'
    ? 'Aucun texte détecté. Contrôlez l’original et le PDF préparé par l’agent.'
    : 'Le document doit être vérifié par le gestionnaire.');
}

function scriptAgent() {
  return `<script type="module">
    const panel=document.querySelector('#agent-panel');
    if(panel){
      const id=panel.dataset.agentPiece,status=document.querySelector('#agent-status'),meta=document.querySelector('#agent-meta'),pdf=document.querySelector('#agent-pdf'),details=document.querySelector('#agent-text'),text=document.querySelector('#agent-text-content');
      async function refresh(){
        try{
          const response=await fetch('/api/piece/'+encodeURIComponent(id)+'/agent',{cache:'no-store'});
          if(!response.ok)throw new Error();
          const result=await response.json();
          panel.dataset.agentState=result.status;
          status.textContent=result.message;
          meta.textContent='Format détecté : '+(result.mime||'en cours')+(result.conversion?' · '+result.conversion:'')+' · '+(result.engine||'OCR Windows fr-FR')+' · aucun appel à une API externe';
          if(result.pdf){pdf.href='/pdf-converti/'+encodeURIComponent(id);pdf.hidden=false;}
          text.textContent=result.text;
          details.hidden=!result.text;
          if(['en_attente','en_cours'].includes(result.status))setTimeout(refresh,1200);
        }catch{status.textContent='État de l’agent momentanément indisponible. Actualisez la fiche pour réessayer.';}
      }
      if(['en_attente','en_cours'].includes(panel.dataset.agentState))setTimeout(refresh,500);
    }
  </script>`;
}

const server = createServer(async (req, res) => {
  res.setHeader('Content-Security-Policy', "frame-ancestors 'none'; base-uri 'none'; form-action 'self'");
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  const host = '127.0.0.1:' + server.address().port;
  const send = (status, body, type = 'text/html; charset=utf-8') => {
    res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    res.end(body);
  };
  try {
    if (req.headers.host !== host) return send(403, 'Adresse locale requise.');
    const url = new URL(req.url, 'http://' + host);
    if (url.pathname === '/declarations' || url.pathname.startsWith('/declarations/')) {
      return await gererDeclarations({ db, req, res, url, host, page, send });
    }
    if (req.method === 'POST' && url.pathname === '/importer') {
      if (req.headers.origin !== 'http://' + host) return send(403, 'Origine locale requise.');
      try {
        const result = await importer(db, process.env.PFISTER_INVENTAIRE || join(import.meta.dirname, 'inventaire-genere.csv'),
          process.env.PFISTER_DEPOT || join(import.meta.dirname, 'depot-kdrive'));
        return res.writeHead(303, { Location: '/?ajouts=' + result.added + '&lignes=' + result.total }).end();
      } catch (err) {
        return send(400, page('Import interrompu', `<p>${escape(err.message)}</p><a href="/">Retour à la file</a>`));
      }
    }
    const pieces = catalogue();
    const agentApi = /^\/api\/piece\/([a-f0-9-]+)\/agent$/.exec(url.pathname);
    if (req.method === 'GET' && agentApi) {
      const piece = pieces.get(agentApi[1]);
      if (!piece || !estDepotPortail(piece[2])) {
        return send(404, JSON.stringify({ error: 'Pièce de portail introuvable.' }), 'application/json; charset=utf-8');
      }
      const result = consulterTraitement(db, agentApi[1]);
      let pages = [];
      try { pages = JSON.parse(result?.pages_json || '[]'); } catch {}
      const text = pages.map(page => `Page ${page.page}\n${page.text || ''}`).join('\n\n');
      return send(200, JSON.stringify({
        status: result?.statut || 'en_attente',
        message: messageAgent(result),
        mime: result?.mime_detecte || '',
        conversion: result?.conversion || '',
        engine: result?.moteur || 'OCR Windows fr-FR',
        pdf: Boolean(result?.pdf),
        text: text.slice(0, 30_000) + (text.length > 30_000 ? '\n\n[Texte tronqué dans l’interface.]' : ''),
      }), 'application/json; charset=utf-8');
    }
    if (req.method === 'GET' && url.pathname === '/api/queue') {
      const queue = [...pieces].map(([id, [, , row]]) => {
        const result = estDepotPortail(row)
          ? db.prepare('SELECT statut,erreur,ocr_statut FROM traitements_documents WHERE piece=?').get(id)
          : null;
        return { id, portal: Boolean(result), status: result?.statut || '', message: result ? messageAgent(result) : '' };
      });
      return send(200, JSON.stringify({ pieces: queue }), 'application/json; charset=utf-8');
    }
    if (req.method === 'GET' && url.pathname === '/') {
      const summary = url.searchParams.has('ajouts') ? `<p role="status">Lignes à vérifier : ${escape(url.searchParams.get('lignes'))}. Nouvelles pièces : ${escape(url.searchParams.get('ajouts'))}.</p>` : '';
      const rows = [...pieces].map(([id, [title,,row]]) => {
        const d = decision(id, row);
        const agent = estDepotPortail(row) ? db.prepare('SELECT statut,erreur,ocr_statut FROM traitements_documents WHERE piece=?').get(id) : null;
        const agentStatus = agent ? `<p><small data-queue-agent>Agent : ${escape(messageAgent(agent))}</small></p>` : '';
        return `<article data-queue-piece="${escape(id)}"><h2><a href="/piece/${id}">${escape(title)}</a></h2><p>${escape(d.dossier || 'Dossier à identifier')} · ${escape(d.annee || 'Année à vérifier')} · ${escape(d.statut)}</p><small>${row ? escape(row.reception || 'Réception inconnue') : 'Exemple du kit'}</small>${agentStatus}</article>`;
      }).join('');
      const queuePolling = `<script type="module">
        const queue=document.querySelector('[data-manager-queue]');
        if(queue){
          async function refresh(){
            try{
              const response=await fetch('/api/queue',{cache:'no-store'});
              if(!response.ok)throw new Error();
              const result=await response.json();
              const current=[...queue.querySelectorAll('[data-queue-piece]')];
              const known=new Set(current.map(item=>item.dataset.queuePiece));
              if(result.pieces.length!==current.length||result.pieces.some(piece=>!known.has(piece.id))){location.reload();return;}
              for(const piece of result.pieces){
                if(!piece.portal)continue;
                const item=current.find(entry=>entry.dataset.queuePiece===piece.id);
                const label=item?.querySelector('[data-queue-agent]');
                if(label)label.textContent='Agent : '+piece.message;
              }
            }catch{}
            setTimeout(refresh,2500);
          }
          setTimeout(refresh,1200);
        }
      </script>`;
      return send(200, page('File du gestionnaire', '<p><a href="/declarations">Préparer les déclarations finales</a></p><form action="/importer" method="post"><button>Importer l’inventaire</button></form>' + summary + `<section data-manager-queue>${rows}</section>${queuePolling}`));
    }
    const publicationMatch = /^\/piece\/([a-f0-9-]+)\/publication$/.exec(url.pathname);
    if (publicationMatch && req.method === 'POST') {
      if (req.headers.origin !== 'http://' + host) return send(403, 'Origine locale requise.');
      const row = pieces.get(publicationMatch[1])?.[2];
      if (!estDepotPortail(row)) return send(404, 'Pièce de portail introuvable.');
      let body = '';
      req.setEncoding('utf8');
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 2048) return send(413, 'Formulaire trop long.');
      }
      const fields = new URLSearchParams(body);
      const savedDecision = decision(row.id, row);
      if (fields.get('revision') !== String(savedDecision.revision)) return send(409, 'Actualisez la fiche de la pièce.');
      const action = fields.get('action');
      if (action === 'publier') {
        const owner = row.mandat === 'VD-2026-TEST-A' ? 'Alpha' : row.mandat === 'VD-2026-TEST-B' ? 'Bêta' : '';
        if (!owner || owner !== savedDecision.dossier || savedDecision.annee !== row.annee_source || savedDecision.statut !== 'Rattachement validé') {
          return send(400, page('Rattachement à valider', '<p>Validez le dossier et l’année d’origine avant la publication au client.</p><a href="/piece/' + row.id + '">Revenir à la pièce</a>'));
        }
        db.prepare('INSERT OR REPLACE INTO publications_pieces (piece,date_utc) VALUES (?,CURRENT_TIMESTAMP)').run(row.id);
      } else if (action === 'retirer') {
        db.prepare('DELETE FROM publications_pieces WHERE piece=?').run(row.id);
      } else return send(400, 'Action inconnue.');
      return res.writeHead(303, { Location: '/piece/' + row.id + '?enregistre=1' }).end();
    }
    const match = /^\/(piece|pdf|pdf-converti)\/([a-z0-9-]+)$/.exec(url.pathname);
    if (!match || !pieces.has(match[2])) return send(404, 'Pièce introuvable.');
    const [, route, id] = match;
    if (req.method === 'GET' && route === 'pdf-converti') {
      const pdf = lirePdfPrepare(db, id);
      if (!pdf) return send(404, 'PDF préparé indisponible. Actualisez la fiche du gestionnaire.');
      return send(200, Buffer.from(pdf), 'application/pdf');
    }
    if (req.method === 'GET' && route === 'pdf') {
      if (!exemples.has(id)) {
        const { contenu, mime } = db.prepare(`SELECT p.contenu,u.mime FROM pieces_importees p
          LEFT JOIN uploads_client u ON u.piece=p.id WHERE p.id=?`).get(id);
        const pdf = mime === 'application/pdf' || (!mime && Buffer.from(contenu.subarray(0, 5)).toString() === '%PDF-');
        return send(200, Buffer.from(contenu), mime || (pdf ? 'application/pdf' : 'application/octet-stream'));
      }
      return send(200, await readFile(new URL('./essais-lecture/' + id + '.pdf', import.meta.url)), 'application/pdf');
    }
    if (route === 'piece' && req.method === 'GET') {
      const piece = pieces.get(id);
      const agentHtml = estDepotPortail(piece[2]) ? panneauAgent(id) : '';
      return send(200, fileForm(id, piece, url.searchParams.has('enregistre'), agentHtml));
    }
    if (route !== 'piece' || req.method !== 'POST') return send(405, 'Méthode indisponible.');
    if (req.headers.origin !== 'http://' + host) return send(403, 'Origine locale requise.');
    let body = '';
    req.setEncoding('utf8');
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 16384) return send(413, 'Formulaire trop long.');
    }
    const fields = new URLSearchParams(body);
    const dossier = fields.get('dossier'), annee = fields.get('annee'), statut = fields.get('statut');
    const motif = fields.get('motif')?.trim();
    const revision = fields.get('revision');
    const enAttente = statut === 'À vérifier';
    if (!(dossiers.includes(dossier) || (enAttente && dossier === '')) ||
        !(annees.includes(annee) || (enAttente && annee === '')) || !(statuts.includes(statut) || statut === traitee) ||
        !motif || motif.length > 600 || !/^\d+$/.test(revision)) return send(400, 'Vérifiez les champs et le motif.');
    const current = decision(id, pieces.get(id)[2]);
    if (Number(revision) === current.revision && statut === traitee &&
        (current.statut === 'À vérifier' || dossier !== current.dossier || annee !== current.annee)) {
      return send(400, page('Rattachement à valider', `<p>Validez le dossier et l’année avant de marquer la pièce comme traitée.</p><a href="/piece/${id}">Revenir à la pièce</a>`));
    }
    const result = revision === '0'
      ? db.prepare('INSERT OR IGNORE INTO decisions (dossier,annee,statut,motif,piece,revision) VALUES (?,?,?,?,?,1)')
        .run(dossier, annee, statut, motif, id)
      : db.prepare('UPDATE decisions SET dossier=?, annee=?, statut=?, motif=?, revision=revision+1 WHERE piece=? AND revision=?')
        .run(dossier, annee, statut, motif, id, Number(revision));
    if (!result.changes) {
      return send(409, page('Décision déjà modifiée', `<a href="/piece/${id}">Relire la dernière décision</a>`));
    }
    res.writeHead(303, { Location: '/piece/' + id + '?enregistre=1' }).end();
  } catch (err) {
    console.error(err.message);
    if (!res.headersSent) send(500, 'Impossible de lire la pièce ou d’enregistrer la décision.');
  }
});
server.listen(Number(process.env.PFISTER_PILOTE_PORT || 4178), '127.0.0.1', () =>
  console.log('File du gestionnaire : http://127.0.0.1:' + server.address().port));
