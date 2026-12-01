import phoneLogo from '../assets/logo_contact/telephone.png';
import whatsappLogo from '../assets/logo_contact/whatsapp.png';
import imoLogo from '../assets/logo_contact/imo.png';
import telegramLogo from '../assets/logo_contact/telegramme.png';

const copy = {
  fr: {
    button: 'Nous contacter',
    menu: 'Choisissez un moyen de contact',
    phone: 'Téléphone',
    whatsapp: 'WhatsApp',
    imo: 'IMO',
    telegram: 'Telegram',
    imoHint: 'Ouvrir IMO et rechercher ce numéro',
  },
  en: {
    button: 'Contact us',
    menu: 'Choose a contact method',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    imo: 'IMO',
    telegram: 'Telegram',
    imoHint: 'Open IMO and search for this number',
  },
  de: {
    button: 'Kontaktieren Sie uns',
    menu: 'Kontaktmöglichkeit auswählen',
    phone: 'Telefon',
    whatsapp: 'WhatsApp',
    imo: 'IMO',
    telegram: 'Telegram',
    imoHint: 'IMO öffnen und nach dieser Nummer suchen',
  },
  it: {
    button: 'Contattateci',
    menu: 'Scegliete un metodo di contatto',
    phone: 'Telefono',
    whatsapp: 'WhatsApp',
    imo: 'IMO',
    telegram: 'Telegram',
    imoHint: 'Aprite IMO e cercate questo numero',
  },
  es: {
    button: 'Contáctenos',
    menu: 'Elija un medio de contacto',
    phone: 'Teléfono',
    whatsapp: 'WhatsApp',
    imo: 'IMO',
    telegram: 'Telegram',
    imoHint: 'Abra IMO y busque este número',
  },
  pt: {
    button: 'Contacte-nos',
    menu: 'Escolha uma forma de contacto',
    phone: 'Telefone',
    whatsapp: 'WhatsApp',
    imo: 'IMO',
    telegram: 'Telegram',
    imoHint: 'Abra o IMO e procure este número',
  },
  ru: {
    button: 'Связаться с нами',
    menu: 'Выберите способ связи',
    phone: 'Телефон',
    whatsapp: 'WhatsApp',
    imo: 'IMO',
    telegram: 'Telegram',
    imoHint: 'Откройте IMO и найдите этот номер',
  },
};

const renderWidget = () => {
  if (document.querySelector('.pf-contact-widget')) return;
  const widget = document.createElement('aside');
  widget.className = 'pf-contact-widget';
  widget.innerHTML = `
    <div class="pf-contact-widget__menu" id="pfContactChoices" role="group" hidden>
      <p class="pf-contact-widget__title"></p>
      <a class="pf-contact-widget__choice" href="tel:+41784012083" data-choice="phone"><img class="pf-contact-widget__icon pf-contact-widget__icon--phone" src="${phoneLogo}" alt="" aria-hidden="true" /><span class="pf-contact-widget__label"></span></a>
      <a class="pf-contact-widget__choice" href="https://wa.me/41784012083" target="_blank" rel="noopener noreferrer" data-choice="whatsapp"><img class="pf-contact-widget__icon" src="${whatsappLogo}" alt="" aria-hidden="true" /><span class="pf-contact-widget__label"></span></a>
      <a class="pf-contact-widget__choice" href="https://imo.im/" target="_blank" rel="noopener noreferrer" aria-label="IMO, +41 78 401 20 83" data-choice="imo"><img class="pf-contact-widget__icon" src="${imoLogo}" alt="" aria-hidden="true" /><span class="pf-contact-widget__text"><span class="pf-contact-widget__label"></span><small class="pf-contact-widget__hint">+41 78 401 20 83</small></span></a>
      <a class="pf-contact-widget__choice" href="https://t.me/+41784012083" target="_blank" rel="noopener noreferrer" data-choice="telegram"><img class="pf-contact-widget__icon" src="${telegramLogo}" alt="" aria-hidden="true" /><span class="pf-contact-widget__label"></span></a>
    </div>
    <button class="pf-contact-widget__toggle" type="button" aria-expanded="false" aria-controls="pfContactChoices">
      <svg class="pf-contact-widget__chat-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.5-.8L4 20l1.2-4A7.5 7.5 0 1 1 20 11.5Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 11.5h.01M12.5 11.5h.01M17 11.5h.01" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>
      <span class="pf-contact-widget__button-label"></span>
      <span class="pf-contact-widget__close" aria-hidden="true">×</span>
    </button>
  `;
  document.body.append(widget);

  const toggle = widget.querySelector('.pf-contact-widget__toggle');
  const menu = widget.querySelector('.pf-contact-widget__menu');
  const applyCopy = (language = document.documentElement.lang) => {
    const text = copy[language] ?? copy.fr;
    widget.querySelector('.pf-contact-widget__button-label').textContent = text.button;
    toggle.setAttribute('aria-label', text.button);
    widget.querySelector('.pf-contact-widget__title').textContent = text.menu;
    menu.setAttribute('aria-label', text.menu);
    widget.querySelector('[data-choice="imo"]').setAttribute('aria-label', `${text.imo}, ${text.imoHint}: +41 78 401 20 83`);
    widget.querySelector('[data-choice="imo"] .pf-contact-widget__hint').textContent = text.imoHint;
    Object.entries({ phone: text.phone, whatsapp: text.whatsapp, imo: text.imo, telegram: text.telegram }).forEach(([choice, label]) => {
      widget.querySelector(`[data-choice="${choice}"] .pf-contact-widget__label`).textContent = label;
    });
  };
  const close = (restoreFocus = false) => {
    toggle.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
    widget.classList.remove('is-open');
    if (restoreFocus) toggle.focus();
  };

  applyCopy();
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    menu.hidden = expanded;
    widget.classList.toggle('is-open', !expanded);
    if (!expanded) menu.querySelector('a')?.focus();
  });
  document.addEventListener('click', (event) => {
    if (!widget.contains(event.target)) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) close(true);
  });
  document.addEventListener('pf:language-change', (event) => applyCopy(event.detail?.language));
};

export const setupContactWidget = () => {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderWidget, { once: true });
  } else {
    renderWidget();
  }
};
