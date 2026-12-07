import siteData from '../site-data.json';
import { createEngine, labels, limits } from '../src/chat-engine.js';

export function setupChatbot(siteBase) {
  const root = document.createElement('div');
  root.className = 'pf-chat';
  root.lang = 'fr';
  root.innerHTML = `
    <button class="pf-chat__launch" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="pf-chat-dialog">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2.2-4.4A8.5 8.5 0 1 1 21 11.5Z"/><path d="M9 10h7M9 14h5"/>
      </svg>
      Assistant
    </button>
    <dialog class="pf-chat__dialog" id="pf-chat-dialog" aria-labelledby="pf-chat-title">
      <header class="pf-chat__header">
        <h2 id="pf-chat-title" tabindex="-1"><span>Assistant du cabinet</span>${siteData.name}</h2>
        <button type="button" class="pf-chat__reset" aria-label="Recommencer la conversation" title="Recommencer"><svg class="pf-chat__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/></svg></button>
        <button class="pf-chat__close" type="button" aria-label="Fermer l’assistant" title="Fermer"><svg class="pf-chat__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 6 12 12m0-12L6 18"/></svg></button>
      </header>
      <div class="pf-chat__body">
        <div class="pf-chat__messages" role="log" aria-label="Conversation"></div>
        <div class="pf-chat__choices" role="group" aria-label="Sujets proposés"></div>
      </div>
      <form class="pf-chat__form">
        <input aria-label="Votre question" aria-describedby="pf-chat-note" name="question" placeholder="Écrivez votre question…" maxlength="${limits.message}" autocomplete="off" required>
        <button type="submit" aria-label="Envoyer le message" title="Envoyer"><svg class="pf-chat__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg></button>
      </form>
      <p class="pf-chat__note" id="pf-chat-note">Gardez les détails de votre dossier pour le cabinet.</p>
    </dialog>`;
  document.body.append(root);

  const launch = root.querySelector('.pf-chat__launch');
  const dialog = root.querySelector('dialog');
  const heading = dialog.querySelector('h2');
  const body = dialog.querySelector('.pf-chat__body');
  const messages = dialog.querySelector('.pf-chat__messages');
  const choices = dialog.querySelector('.pf-chat__choices');
  const form = dialog.querySelector('form');
  const input = form.elements.question;
  const engine = createEngine(siteData);
  let seen, previous, pending, flow;

  function bubble(text, type) {
    const el = document.createElement('div');
    el.className = 'pf-chat__message pf-chat__message--' + type;
    el.textContent = text;
    messages.append(el);
    return el;
  }

  function showChoices(keys, max) {
    choices.replaceChildren();
    for (const key of keys.filter(k => !seen.has(k)).slice(0,max)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = labels[key];
      button.onclick = () => submit(button.textContent,key);
      choices.append(button);
    }
  }

  function link(action) {
    const a=document.createElement('a');
    a.textContent=action.label;
    a.href=action.href ?? siteBase+action.path;
    choices.append(a);
  }

  function reset(restore = false) {
    seen=new Set();
    try {
      const saved=restore && JSON.parse(sessionStorage.getItem('pf-chat-seen') || '[]');
      if (Array.isArray(saved)) seen=new Set(saved);
      if (!restore) sessionStorage.removeItem('pf-chat-seen');
    } catch { /* Storage is optional. Only topic identifiers are retained. */ }
    previous=Object.keys(siteData.services).find(id=>!siteData.services[id].anchor && location.pathname.endsWith('/'+siteData.pages[siteData.services[id].page].file.replace(/index\.html$/,'')));
    pending=null;
    flow=null;
    input.value='';
    messages.replaceChildren();
    const welcome = bubble(engine.catalog.get('greeting').text, 'answer');
    welcome.classList.add('pf-chat__welcome');
    const salutation = document.createElement('strong');
    salutation.textContent = 'Bonjour et bienvenue !';
    welcome.prepend(salutation);
    showChoices(['services','contact','clarify'],limits.welcome);
  }

  function handleContact(value) {
    switch (flow.step) {
      case 'name':
        if (!/^[\p{L}][\p{L}\p{M} ’'’-]{1,79}$/u.test(value)) return 'Quel nom devons-nous indiquer dans la demande ?';
        flow.name=value;
        flow.step='contact';
        return 'À quelle adresse e-mail ou à quel numéro peut-on vous joindre ?';
      case 'contact':
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && !(/^\+?[\d ()-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g,'')))) return 'Pouvez-vous vérifier votre e-mail ou votre numéro de téléphone ?';
        flow.contact=value;
        flow.step='need';
        return 'En quelques mots, de quelle prestation avez-vous besoin ?';
      case 'need':
        if (value.length<4) return 'Pouvez-vous préciser la prestation souhaitée ?';
        flow.need=value;
        flow.step='confirm';
        return 'Demande de '+flow.kind+' pour '+flow.name+' ('+flow.contact+'). Votre besoin : '+value+'. Confirmez-vous la préparation du courriel ?';
      case 'confirm':
        if (/^(non|annuler)$/i.test(value)) { flow=null; return 'Votre demande a été annulée.'; }
        if (!/^(oui|confirmer|je confirme)$/i.test(value)) return 'Souhaitez-vous préparer ce courriel ? Répondez oui ou non.';
        const body='Bonjour,\n\nJe souhaite un '+flow.kind+'.\n'+flow.need+'\n\n'+flow.name+'\n'+flow.contact;
        link({label:'Ouvrir le courriel',href:'mailto:'+siteData.email+'?subject='+encodeURIComponent('Demande de '+flow.kind)+'&body='+encodeURIComponent(body)});
        flow=null;
        return 'Votre demande est prête. Ouvrez le courriel pour le relire et l’envoyer au cabinet.';
    }
  }

  function submit(value, choice) {
    choices.replaceChildren();
    bubble(value,'user');
    input.focus({preventScroll:true});
    if (flow) {
      bubble(handleContact(value),'answer');
      body.scrollTop=body.scrollHeight;
      return;
    }
    let key=choice || engine.match(value,previous,pending);
    if (key==='price' && previous) key='price.'+previous;
    const answer=engine.catalog.get(key);
    const group=key.split('.')[0];
    seen.add(key);
    seen.add(group);
    if (['phone','address','email'].includes(key)) seen.add('contact');
    try { sessionStorage.setItem('pf-chat-seen',JSON.stringify([...seen])); } catch {}
    if (answer.service) previous=answer.service;
    else if (['services','about','outside'].includes(key)) previous=null;
    pending=['duration','price'].includes(key)?key:null;
    if (['quote','appointment'].includes(key)) flow={kind:key==='quote'?'devis':'rendez-vous',step:'name'};
    const greeting = /^bonsoir/i.test(value) ? 'Bonsoir ! ' : 'Bonjour ! ';
    bubble(key === 'greeting' ? greeting + answer.text : answer.text, 'answer');
    if (answer.action) link(answer.action);
    else showChoices(answer.next,choice?limits.followUp:limits.typed);
    body.scrollTop=body.scrollHeight;
  }

  dialog.querySelector('.pf-chat__reset').onclick=()=>{reset();input.focus();};
  launch.onclick=()=>{
    if (!seen) reset(true);
    dialog.showModal();
    launch.setAttribute('aria-expanded','true');
    heading.focus();
  };
  dialog.querySelector('.pf-chat__close').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{
    launch.setAttribute('aria-expanded','false');
    launch.focus({preventScroll:true});
  });
  form.onsubmit=event=>{
    event.preventDefault();
    const value=input.value.trim();
    if (!value) return;
    input.value='';
    submit(value);
  };
}
