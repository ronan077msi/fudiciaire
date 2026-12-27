import locales from './cookies-locales.json';
import { createContentTranslator } from './service-language.js';

const storageKey = 'pf-cookie-consent';
const fontUrl = 'https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;500;600;700&family=Montserrat:wght@400;500;600;700&display=swap';

function readChoice() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (typeof saved?.statistics === 'boolean' && typeof saved.thirdParty === 'boolean'
      && Number.isFinite(saved.expires) && saved.expires > Date.now()) return saved;
  } catch {
    // An unavailable storage entry leaves optional resources disabled.
  }
  return null;
}

export function setupCookieConsent(siteBase) {
  const footer = document.querySelector('.pf-footer__bottom');
  const policyUrl = `${siteBase}politique-de-confidentialite/`;
  footer.insertAdjacentHTML('afterbegin', `
    <div class="pf-cookie-footer" lang="fr">
      <a class="pf-cookie-link" href="${policyUrl}">Politique de confidentialité</a>
      <button class="pf-cookie-link" type="button" data-cookie-open aria-haspopup="dialog" aria-controls="pf-cookie-settings">Gérer les cookies</button>
    </div>`);
  document.querySelector('.pf-footer').insertAdjacentHTML('afterend', `
    <section class="pf-cookie-panel" aria-labelledby="pf-cookie-title" lang="fr" hidden>
      <h2 id="pf-cookie-title">Préférences de cookies</h2>
      <p>Nous utilisons des cookies pour assurer le bon fonctionnement du site et, avec votre accord, mesurer son audience. Vos données restent confidentielles. <a href="${policyUrl}">En savoir plus</a></p>
      <div class="pf-cookie-actions">
        <button class="btn pf-button pf-button--light" type="button" data-cookie-choice="accept">Tout accepter</button>
        <button class="btn pf-button pf-button--light" type="button" data-cookie-choice="decline">Refuser</button>
        <button class="btn pf-button pf-button--light" type="button" data-cookie-open aria-haspopup="dialog" aria-controls="pf-cookie-settings">Personnaliser</button>
      </div>
    </section>
    <dialog class="pf-cookie-dialog" id="pf-cookie-settings" aria-labelledby="pf-cookie-settings-title" lang="fr">
      <form>
        <h2 id="pf-cookie-settings-title" tabindex="-1">Personnaliser les cookies</h2>
        <div class="pf-cookie-options">
          <label><input type="checkbox" checked disabled> <span>Cookies nécessaires <small>Toujours actifs. Ils mémorisent vos préférences et permettent le fonctionnement du site.</small></span></label>
          <label><input type="checkbox" name="statistics"> <span>Cookies statistiques <small>Ils permettent de mesurer l’audience du site.</small></span></label>
          <label><input type="checkbox" name="thirdParty"> <span>Cookies et services tiers <small>Ils permettent de charger des cartes, des vidéos et des polices externes.</small></span></label>
        </div>
        <div class="pf-cookie-actions">
          <button class="btn pf-button pf-button--primary" type="submit">Enregistrer mes choix</button>
          <button class="btn pf-button pf-button--light" type="button" data-cookie-close>Annuler</button>
        </div>
      </form>
    </dialog>`);

  const banner = document.querySelector('.pf-cookie-panel');
  const dialog = document.querySelector('#pf-cookie-settings');
  const form = dialog.querySelector('form');
  const map = document.querySelector('[data-map-src]');
  const manageButton = footer.querySelector('[data-cookie-open]');
  map?.insertAdjacentHTML('afterend', `
    <button class="btn pf-button pf-button--light pf-map-settings" type="button" data-cookie-open aria-haspopup="dialog" aria-controls="pf-cookie-settings" lang="fr">Configurer les cookies pour afficher la carte</button>`);
  const mapButton = map?.nextElementSibling;
  const translatedRegions = [footer.querySelector('.pf-cookie-footer'), banner, dialog, mapButton]
    .filter(Boolean).map(element => ({ element, translator: createContentTranslator(element, locales) }));
  const setLanguage = language => translatedRegions.forEach(({ element, translator }) => {
    translator.apply(language);
    element.lang = language;
  });
  setLanguage(document.documentElement.lang.split('-')[0]);
  document.addEventListener('pf:language-change', event => setLanguage(event.detail.language));
  const fontSheet = document.createElement('link');
  fontSheet.rel = 'stylesheet';
  fontSheet.href = fontUrl;
  let choice = readChoice();
  let opener;

  // TODO: Install analytics only when statistics is allowed, and stop collection on revocation.
  // TODO: Add future third-party embeds with data-cookie-src and no initial src.
  function applyChoice() {
    const thirdParty = choice?.thirdParty === true;
    if (thirdParty && !fontSheet.isConnected) document.head.append(fontSheet);
    if (!thirdParty) fontSheet.remove();

    for (const resource of document.querySelectorAll('[data-map-src], [data-cookie-src]')) {
      if (thirdParty && !resource.hasAttribute('src')) resource.src = resource.dataset.mapSrc ?? resource.dataset.cookieSrc;
      if (!thirdParty) resource.removeAttribute('src');
      resource.hidden = !thirdParty;
    }

    if (mapButton) mapButton.hidden = thirdParty;
    banner.hidden = Boolean(choice);
  }

  function saveChoice(statistics, thirdParty) {
    const expires = new Date();
    const currentDay = expires.getDate();
    expires.setDate(1);
    expires.setMonth(expires.getMonth() + 6);
    const lastDay = new Date(expires.getFullYear(), expires.getMonth() + 1, 0).getDate();
    expires.setDate(Math.min(currentDay, lastDay));
    choice = { statistics, thirdParty, expires: expires.getTime() };
    try {
      localStorage.setItem(storageKey, JSON.stringify(choice));
    } catch {
      // The choice still applies to this page when browser storage is disabled.
    }
    applyChoice();
  }

  document.querySelectorAll('[data-cookie-open]').forEach(button => {
    button.addEventListener('click', () => {
      opener = button;
      form.elements.statistics.checked = choice?.statistics === true;
      form.elements.thirdParty.checked = choice?.thirdParty === true;
      dialog.showModal();
      dialog.querySelector('h2').focus();
    });
  });

  banner.querySelectorAll('[data-cookie-choice]').forEach(button => {
    button.addEventListener('click', () => {
      const allowed = button.dataset.cookieChoice === 'accept';
      saveChoice(allowed, allowed);
      manageButton.focus({ preventScroll: true });
    });
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    saveChoice(form.elements.statistics.checked, form.elements.thirdParty.checked);
    dialog.close();
  });

  dialog.querySelector('[data-cookie-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    const target = opener?.getClientRects().length ? opener : manageButton;
    target.focus({ preventScroll: true });
  });

  window.addEventListener('storage', event => {
    if (event.key !== storageKey && event.key !== null) return;
    choice = readChoice();
    applyChoice();
  });
  window.addEventListener('pageshow', refreshExpiry);
  document.addEventListener('visibilitychange', refreshExpiry);
  function refreshExpiry() {
    if (choice && choice.expires <= Date.now()) {
      choice = null;
      applyChoice();
    }
  }

  applyChoice();
}
