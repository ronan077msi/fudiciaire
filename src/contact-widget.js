import phoneLogo from '../assets/logo_contact/telephone.png';
import discussLogo from '../assets/logo_contact/discuter.png';
import whatsappLogo from '../assets/logo_contact/whatsapp.png';
import imoLogo from '../assets/logo_contact/imo.png';
import telegramLogo from '../assets/logo_contact/telegramme.png';
import './styles/contact-widget.css';

const imoNumber = '+41 78 401 20 83';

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
    <button class="pf-contact-widget__toggle" type="button" aria-expanded="false" aria-controls="pfContactChoices">
      <span class="pf-contact-widget__toggle-icon" aria-hidden="true">
        <img class="pf-contact-widget__chat-icon" src="${discussLogo}" alt="" />
        <span class="pf-contact-widget__close"></span>
      </span>
      <span class="pf-contact-widget__button-label"></span>
    </button>
    <div class="pf-contact-widget__menu" id="pfContactChoices" role="group" aria-labelledby="pfContactChoicesTitle" hidden inert>
      <p class="pf-contact-widget__title" id="pfContactChoicesTitle"></p>
      <a class="pf-contact-widget__choice" href="tel:+41784012089" data-choice="phone"><img class="pf-contact-widget__icon pf-contact-widget__icon--phone" src="${phoneLogo}" alt="" aria-hidden="true" /><span class="pf-contact-widget__label"></span></a>
      <a class="pf-contact-widget__choice" href="https://wa.me/417834925543" target="_blank" rel="noopener noreferrer" data-choice="whatsapp"><img class="pf-contact-widget__icon" src="${whatsappLogo}" alt="" aria-hidden="true" /><span class="pf-contact-widget__label"></span></a>
      <a class="pf-contact-widget__choice" href="https://imo.im/" target="_blank" rel="noopener noreferrer" data-choice="imo">
        <img class="pf-contact-widget__icon" src="${imoLogo}" alt="" aria-hidden="true" />
        <span class="pf-contact-widget__text">
          <span class="pf-contact-widget__label"></span>
          <small class="pf-contact-widget__hint"></small>
          <small class="pf-contact-widget__number" dir="ltr">${imoNumber}</small>
        </span>
      </a>
      <a class="pf-contact-widget__choice" href="https://t.me/+41784012083" target="_blank" rel="noopener noreferrer" data-choice="telegram"><img class="pf-contact-widget__icon" src="${telegramLogo}" alt="" aria-hidden="true" /><span class="pf-contact-widget__label"></span></a>
    </div>
  `;
  document.body.append(widget);

  const toggle = widget.querySelector('.pf-contact-widget__toggle');
  const menu = widget.querySelector('.pf-contact-widget__menu');
  const applyCopy = (language = document.documentElement.lang) => {
    const text = copy[language] ?? copy.fr;
    widget.querySelector('.pf-contact-widget__button-label').textContent = text.button;
    widget.querySelector('.pf-contact-widget__title').textContent = text.menu;
    widget.querySelector('[data-choice="imo"] .pf-contact-widget__hint').textContent = text.imoHint;
    Object.entries({ phone: text.phone, whatsapp: text.whatsapp, imo: text.imo, telegram: text.telegram }).forEach(([choice, label]) => {
      widget.querySelector(`[data-choice="${choice}"] .pf-contact-widget__label`).textContent = label;
    });
  };
  const close = (restoreFocus = false) => {
    if (menu.hidden) return;
    toggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) toggle.focus({ preventScroll: true });
    menu.inert = true;
    menu.hidden = true;
  };

  applyCopy();
  toggle.addEventListener('click', () => {
    if (!menu.hidden) {
      close(menu.contains(document.activeElement));
      return;
    }
    toggle.setAttribute('aria-expanded', 'true');
    menu.hidden = false;
    menu.inert = false;
    menu.querySelector('a').focus({ preventScroll: true });
  });
  document.addEventListener('click', (event) => {
    if (!widget.contains(event.target)) close(menu.contains(document.activeElement));
  });
  widget.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !widget.contains(event.relatedTarget)) close();
  });
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) close(true);
  });
  widget.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || menu.hidden) return;
    event.preventDefault();
    close(true);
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
