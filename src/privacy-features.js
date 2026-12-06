import { setupCookieConsent } from './cookie-consent.js';
import './styles/privacy-features.scss';

const french = [
  'La newsletter de Fiduciaire Pfister',
  'Recevez nos conseils pour préparer votre déclaration d’impôt, tenir vos comptes et suivre vos échéances en Suisse.',
  'Adresse e-mail', 'Préparer ma demande d’inscription',
  'Votre messagerie s’ouvrira avec une demande à envoyer à Fiduciaire Pfister. Pour vous désinscrire, écrivez-nous à la même adresse.',
  'Demande d’inscription à la newsletter', 'Je souhaite recevoir la newsletter de Fiduciaire Pfister à cette adresse.',
];

const translations = {
  fr: french,
  en: ['The Fiduciaire Pfister newsletter', 'Get advice on preparing your tax return, keeping your accounts and tracking deadlines in Switzerland.', 'Email address', 'Prepare my subscription request', 'Your email app will open a request for you to send to Fiduciaire Pfister. To unsubscribe, write to the same address.', 'Newsletter subscription request', 'I would like to receive the Fiduciaire Pfister newsletter at this address.'],
  de: ['Der Newsletter von Fiduciaire Pfister', 'Erhalten Sie Tipps zur Steuererklärung, zur Buchhaltung und zu Fristen in der Schweiz.', 'E-Mail-Adresse', 'Anmeldeanfrage vorbereiten', 'Ihr E-Mail-Programm öffnet eine Anfrage, die Sie an Fiduciaire Pfister senden können. Für die Abmeldung schreiben Sie an dieselbe Adresse.', 'Anmeldung zum Newsletter', 'Ich möchte den Newsletter von Fiduciaire Pfister unter dieser Adresse erhalten.'],
  it: ['La newsletter di Fiduciaire Pfister', 'Ricevete consigli sulla dichiarazione dei redditi, sulla contabilità e sulle scadenze in Svizzera.', 'Indirizzo e-mail', 'Prepara la richiesta di iscrizione', 'La vostra app di posta aprirà una richiesta da inviare a Fiduciaire Pfister. Per disiscrivervi, scrivete allo stesso indirizzo.', 'Richiesta di iscrizione alla newsletter', 'Desidero ricevere la newsletter di Fiduciaire Pfister a questo indirizzo.'],
  es: ['El boletín de Fiduciaire Pfister', 'Reciba consejos para preparar su declaración de impuestos, llevar sus cuentas y cumplir los plazos en Suiza.', 'Correo electrónico', 'Preparar mi solicitud de suscripción', 'Su aplicación de correo abrirá una solicitud para enviar a Fiduciaire Pfister. Para darse de baja, escriba a la misma dirección.', 'Solicitud de suscripción al boletín', 'Quiero recibir el boletín de Fiduciaire Pfister en esta dirección.'],
  pt: ['A newsletter da Fiduciaire Pfister', 'Receba conselhos para preparar a declaração de impostos, tratar da contabilidade e acompanhar os prazos na Suíça.', 'Endereço de e-mail', 'Preparar o pedido de subscrição', 'A aplicação de e-mail abre um pedido para enviar à Fiduciaire Pfister. Para cancelar a subscrição, escreva para o mesmo endereço.', 'Pedido de subscrição da newsletter', 'Pretendo receber a newsletter da Fiduciaire Pfister neste endereço.'],
  ru: ['Рассылка Fiduciaire Pfister', 'Получайте советы по налоговой декларации, бухгалтерскому учёту и срокам в Швейцарии.', 'Адрес электронной почты', 'Подготовить запрос на подписку', 'В почтовом приложении откроется запрос для отправки в Fiduciaire Pfister. Чтобы отписаться, напишите на тот же адрес.', 'Запрос на подписку на рассылку', 'Я хочу получать рассылку Fiduciaire Pfister на этот адрес.'],
};

const copy = (index) => `<span data-privacy-copy="${index}">${french[index]}</span>`;

export const newsletterMarkup = `
  <section class="pf-newsletter" aria-labelledby="pf-newsletter-title">
    <div class="container pf-container pf-newsletter__layout">
      <div>
        <h2 id="pf-newsletter-title">${copy(0)}</h2>
        <p>${copy(1)}</p>
      </div>
      <form id="pf-newsletter-form" method="post" aria-describedby="pf-newsletter-note">
        <label for="pf-newsletter-email">${copy(2)}</label>
        <div class="pf-newsletter__fields">
          <input id="pf-newsletter-email" name="email" type="email" autocomplete="email" required maxlength="254" />
          <button class="btn pf-button pf-button--primary" type="submit">${copy(3)}</button>
        </div>
        <p id="pf-newsletter-note">${copy(4)}</p>
      </form>
    </div>
  </section>`;

export function setupPrivacyFeatures(siteBase) {
  setupCookieConsent(siteBase);

  let language = document.documentElement.lang.split('-')[0];
  document.addEventListener('pf:language-change', event => {
    language = event.detail.language;
    const strings = translations[language] ?? french;
    document.querySelectorAll('[data-privacy-copy]').forEach(element => {
      element.textContent = strings[element.dataset.privacyCopy];
    });
  });
  document.querySelector('#pf-newsletter-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get('email');
    const strings = translations[language] ?? french;
    const subject = encodeURIComponent(strings[5]);
    const body = encodeURIComponent(`${strings[6]}\n\n${email}`);
    window.location.href = `mailto:info@fiduciairepfister.ch?subject=${subject}&body=${body}`;
  });
}
