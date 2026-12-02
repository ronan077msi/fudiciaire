import { salaryPageTranslations } from './salaires-rh-translations.js';

const translations = {
  en: {
    '.pf-nav-link': ['Welcome', 'Our offers', 'Company formation', 'Domiciliation', 'About us', 'Contact'],
    '.pf-submenu a': ['Accounting', 'Taxation', 'Payroll', 'Business management', 'Audit'],
    '.pf-hero .pf-eyebrow': ['WELCOME TO FIDUCIAIRE PFISTER AND FIDUCIAIRE A–Z SOLUTIONS SÀRL'],
    '.pf-hero h1': ['Master Swiss tax rules and anticipate every move to secure your growth.'],
    '.pf-hero__quote': ['“In finance, as in chess, there is no luck. Only strategy wins.”'],
    '.pf-hero__actions .pf-button': ['Discover our services'],
    '.pf-hero__actions .pf-text-link': ['Learn more'],
    '.pf-trust h2': ['Expertise and compliance for your peace of mind.'],
    '.pf-trust__promise': ['Your growth, our diligence. Zero fines, 100% optimised.'],
    '.pf-trust h3': ['Why choose us?'],
    '.pf-trust__content > p:last-child': ['Automated accounting, <strong>100% checked by our experts</strong>.'],
    '.pf-section-heading .pf-eyebrow': ['Our services', 'Our tools'],
    '.pf-expertise .pf-section-heading h2': ['Comprehensive expertise <em>at your service</em>'],
    '.pf-expertise .pf-section-heading > p:last-child': ['Rigorous support for your accounting, tax, payroll and administrative needs.'],
    '.pf-expertise-card h3': ['Payroll', 'Accounting', 'Taxation', 'Business law', 'Audit and management accounting', 'Invoicing & administration'],
    '.pf-expertise-card p': [
      'Payroll management. Outsource your HR administration: declarations, calculations and certificates.',
      'Data entry, payment schedules and supplier payments, closing and checking your accounts.',
      'Individual and corporate tax returns, VAT, appeals and representation before the tax authorities.',
      'Advice and legal framework, payroll and contracts. Support during tax audits and dealings with employment services and construction sites.',
      'Beyond the numbers, we turn your financial data into growth drivers. Gain a clear view to manage your business with precision.',
      'Custom QR invoices featuring your logo, organisation and software setup.'
    ],
    '.pf-expertise-card .pf-text-link': ['Let’s discuss this service'],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['Our tools'],
    '.pf-tools .pf-section-heading h2': ['Powerful software at your service'],
    '.pf-tools__capabilities span': ['Digital accounting', 'QR invoices', 'HR management'],
    '.pf-tools__more': ['And much more!'],
    '.pf-about .pf-eyebrow': ['About us'],
    '.pf-about h2': ['Attentive support, <em>every step of the way.</em>'],
    '.pf-about__copy': ['Our team combines technical expertise with an understanding of your challenges. We support you with auditing, accounting, payroll, taxation and strategic advice, whether you are starting a business or looking to manage your activity more effectively.'],
    '.pf-about .pf-text-link': ['Let’s discuss your needs'],
    '.pf-testimonials__heading .pf-eyebrow': ['Client testimonials'],
    '.pf-testimonials__heading h2': ['Our clients’ trust, <em>our finest reference.</em>'],
    '.pf-testimonial__quote': [
      'My payroll is handled for less than the cost of a part-time employee. At last, I can focus on my business!',
      'Meeting Fiduciaire Pfister was a huge relief.',
      'They have become indispensable, going far beyond simply keeping the books.'
    ],
    '.pf-testimonial__details summary': ['Read the full testimonial'],
    '.pf-testimonial__details > div > p': [
      'Before, the 28th of each month was a mad rush. My secretary and I struggled to calculate hours and absences, report illnesses and accidents, handle allowances, salaries and social contributions. We lost a whole day every month and constantly worried about making a mistake.',
      'Your fiduciary firm solved all these problems. Everything is now handled with precision and complete peace of mind. I have more time for my business and my clients.',
      'Whenever I have a question, I get a quick, clear answer, and urgent issues are resolved the same day.',
      'They listen and anticipate: my adviser does more than answer questions; they anticipate my needs and guide my decisions.'
    ],
    '.pf-testimonial__person span': ['Restaurant owner', 'Founder of a digital agency'],
    '.pf-testimonials__cta h3': ['Shall we discuss your project?'],
    '.pf-testimonials__cta p': ['Our team supports you with solutions tailored to your situation and objectives.'],
    '.pf-testimonials__cta .pf-button': ['Contact us'],
    '.pf-cta__content h2': ['LET’S TALK ABOUT YOUR PROJECTS'],
    '.pf-cta__intro': ['Contact us for a complimentary initial meeting and discover how we can support you.'],
    '.pf-cta__phone span': ['or'],
    '.pf-footer__tagline': ['Fiduciaire Pfister and Fiduciaire A–Z Solutions Sàrl'],
    '.pf-footer .row > div:nth-child(2) h2': ['Navigation'],
    '.pf-footer__links li a': ['Our services', 'About us', 'Contact', '+41 21 218 41 28', '+41 78 401 20 83'],
    '.pf-footer .row > div:nth-child(3) .pf-footer__links li:last-child': ['Lausanne, Switzerland'],
    '.pf-footer .row > div:nth-child(3) h2': ['Contact'],
    '.pf-footer__bottom > a': ['Back to top ↑'],
    '.pf-contact-page__eyebrow': ['Here to help'],
    '.pf-contact-page__title': ['Let’s discuss your situation'],
    '.pf-contact-page__lead': ['Contact our team to discuss your needs and arrange an initial meeting.'],
    '.pf-contact-form__heading h2': ['Send us a message'],
    '.pf-contact-form__heading p': ['Fields marked with an asterisk are required.'],
    '.pf-contact-form label[for]': ['Full name *', 'Email address *', 'Telephone', 'Subject of your enquiry *', 'Your message *'],
    '.pf-contact-form select option': ['Choose a subject', 'Payroll', 'Accounting', 'Taxation', 'Business law', 'Audit and management accounting', 'Invoicing and administration', 'Other enquiry'],
    '.pf-contact-form__consent span': ['I agree that the information provided may be used to process my enquiry. *'],
    '.pf-contact-form button[type="submit"]': ['Prepare my message'],
    '.pf-contact-form__note': ['Your email application will open with your enquiry ready to send.'],
    '.pf-contact-details .pf-eyebrow': ['Contact details'],
    '.pf-contact-details h2': ['Fiduciaire Pfister'],
    '.pf-contact-details address': ['Chemin de la Vallombreuse 5<br>1004 Lausanne<br>Switzerland'],
    '.pf-contact-details__directions': ['Open directions in Google Maps'],
    'htmlTitle': ['Fiduciaire Pfister — Your financial wellbeing'],
    'htmlDescription': ['Fiduciaire Pfister in Lausanne: accounting, taxation, payroll management and business advice.'],
    'contactPageTitle': ['Contact — Fiduciaire Pfister'],
    'contactPageDescription': ['Contact Fiduciaire Pfister in Lausanne for accounting, taxation, payroll and business advice.'],
    'mapTitle': ['Google Maps — Fiduciaire Pfister in Lausanne'],
    'menuLabel': ['Open menu', 'Close menu'],
    'languageLabel': ['Change language'],
    'navLabel': ['Main navigation'],
    'showPages': ['Show pages', 'Hide pages']
  },
  de: {
    '.pf-nav-link': ['Willkommen', 'Unsere Angebote', 'Unternehmensgründung', 'Domizilierung', 'Über uns', 'Kontakt'],
    '.pf-submenu a': ['Buchhaltung', 'Steuern', 'Lohnbuchhaltung', 'Unternehmensführung', 'Revision'],
    '.pf-hero .pf-eyebrow': ['WILLKOMMEN BEI FIDUCIAIRE PFISTER UND FIDUCIAIRE A–Z SOLUTIONS SÀRL'],
    '.pf-hero h1': ['Meistern Sie die Schweizer Steuervorschriften und planen Sie vorausschauend, um Ihr Wachstum zu sichern.'],
    '.pf-hero__quote': ['„In der Finanzwelt wie im Schach gibt es keinen Zufall. Nur Strategie führt zum Erfolg.“'],
    '.pf-hero__actions .pf-button': ['Unsere Dienstleistungen entdecken'],
    '.pf-hero__actions .pf-text-link': ['Mehr erfahren'],
    '.pf-trust h2': ['Fachkompetenz und Compliance für Ihre sorgenfreie Zukunft.'],
    '.pf-trust__promise': ['Ihr Wachstum, unsere Sorgfalt. Keine Bussen, 100 % optimiert.'],
    '.pf-trust h3': ['Warum sollten Sie uns wählen?'],
    '.pf-trust__content > p:last-child': ['Automatisierte Buchhaltung, <strong>zu 100 % von unseren Fachleuten geprüft</strong>.'],
    '.pf-section-heading .pf-eyebrow': ['Unsere Dienstleistungen', 'Unsere Tools'],
    '.pf-expertise .pf-section-heading h2': ['Umfassende Fachkompetenz <em>für Sie</em>'],
    '.pf-expertise .pf-section-heading > p:last-child': ['Sorgfältige Unterstützung in den Bereichen Buchhaltung, Steuern, Lohn und Administration.'],
    '.pf-expertise-card h3': ['Lohnbuchhaltung', 'Buchhaltung', 'Steuern', 'Wirtschaftsrecht', 'Revision und Kostenrechnung', 'Rechnungsstellung & Administration'],
    '.pf-expertise-card p': [
      'Lohnabrechnungen. Lagern Sie Ihre HR-Administration aus: Meldungen, Berechnungen und Bescheinigungen.',
      'Erfassung, Zahlungspläne und Lieferantenzahlungen, Abschluss und Kontrolle Ihrer Konten.',
      'Steuererklärungen für natürliche und juristische Personen, MWST, Einsprachen und Vertretung gegenüber der Steuerverwaltung.',
      'Beratung und rechtlicher Rahmen, Löhne und Verträge. Unterstützung bei Steuerprüfungen sowie bei Kontrollen durch Arbeitsämter und auf Baustellen.',
      'Wir machen aus Ihren Finanzdaten konkrete Wachstumsimpulse. So erhalten Sie einen klaren Überblick und können Ihr Unternehmen gezielt steuern.',
      'Individuelle QR-Rechnungen mit Ihrem Logo sowie Organisation und Einrichtung von Software.'
    ],
    '.pf-expertise-card .pf-text-link': ['Sprechen wir über diese Dienstleistung'],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['Unsere Tools'],
    '.pf-tools .pf-section-heading h2': ['Leistungsstarke Software für Sie'],
    '.pf-tools__capabilities span': ['Digitale Buchhaltung', 'QR-Rechnungen', 'HR-Verwaltung'],
    '.pf-tools__more': ['Und vieles mehr!'],
    '.pf-about .pf-eyebrow': ['Über uns'],
    '.pf-about h2': ['Aufmerksame Begleitung, <em>bei jedem Schritt.</em>'],
    '.pf-about__copy': ['Unser Team verbindet Fachwissen mit einem Verständnis für Ihre Anliegen. Wir unterstützen Sie bei Revision, Buchhaltung, Lohn, Steuern und strategischer Beratung – ob Sie ein Unternehmen gründen oder Ihre Geschäftstätigkeit besser steuern möchten.'],
    '.pf-about .pf-text-link': ['Sprechen wir über Ihre Anliegen'],
    '.pf-testimonials__heading .pf-eyebrow': ['Kundenstimmen'],
    '.pf-testimonials__heading h2': ['Das Vertrauen unserer Kunden ist <em>unsere schönste Referenz.</em>'],
    '.pf-testimonial__quote': [
      'Meine Lohnabrechnung kostet weniger als eine Teilzeitkraft. Endlich kann ich mich auf mein Geschäft konzentrieren!',
      'Die Begegnung mit Fiduciaire Pfister war eine grosse Erleichterung.',
      'Sie sind unverzichtbar geworden und leisten weit mehr als eine einfache Buchführung.'
    ],
    '.pf-testimonial__details summary': ['Vollständige Kundenstimme lesen'],
    '.pf-testimonial__details > div > p': [
      'Früher war der 28. des Monats ein hektischer Wettlauf. Meine Sekretärin und ich hatten Mühe, Arbeitsstunden und Abwesenheiten zu berechnen, Krankheits- und Unfallfälle zu melden und Zulagen, Löhne und Sozialabgaben abzuwickeln. Jeden Monat ging ein ganzer Arbeitstag verloren, begleitet von der ständigen Sorge, einen Fehler zu machen.',
      'Ihre Treuhandgesellschaft hat all diese Probleme gelöst. Heute wird alles präzise und mit grosser Ruhe erledigt. Ich habe wieder mehr Zeit für mein Unternehmen und meine Kunden.',
      'Bei Fragen erhalte ich rasch eine klare Antwort. Dringende Anliegen werden noch am selben Tag gelöst.',
      'Aufmerksames Zuhören und Weitblick: Mein Berater beantwortet nicht nur Fragen, sondern erkennt meinen Bedarf frühzeitig und unterstützt mich bei meinen Entscheidungen.'
    ],
    '.pf-testimonial__person span': ['Restaurantinhaber', 'Gründerin einer Digitalagentur'],
    '.pf-testimonials__cta h3': ['Sprechen wir über Ihr Vorhaben?'],
    '.pf-testimonials__cta p': ['Unser Team unterstützt Sie mit Lösungen, die auf Ihre Situation und Ihre Ziele abgestimmt sind.'],
    '.pf-testimonials__cta .pf-button': ['Kontaktieren Sie uns'],
    '.pf-cta__content h2': ['SPRECHEN WIR ÜBER IHRE PROJEKTE'],
    '.pf-cta__intro': ['Kontaktieren Sie uns für ein kostenloses Erstgespräch und erfahren Sie, wie wir Sie unterstützen können.'],
    '.pf-cta__phone span': ['oder'],
    '.pf-footer__tagline': ['Fiduciaire Pfister und Fiduciaire A–Z Solutions Sàrl'],
    '.pf-footer .row > div:nth-child(2) h2': ['Navigation'],
    '.pf-footer__links li a': ['Unsere Dienstleistungen', 'Über uns', 'Kontakt', '+41 21 218 41 28', '+41 78 401 20 83'],
    '.pf-footer .row > div:nth-child(3) .pf-footer__links li:last-child': ['Lausanne, Schweiz'],
    '.pf-footer .row > div:nth-child(3) h2': ['Kontakt'],
    '.pf-footer__bottom > a': ['Zurück nach oben ↑'],
    '.pf-contact-page__eyebrow': ['Wir sind für Sie da'],
    '.pf-contact-page__title': ['Sprechen wir über Ihre Situation'],
    '.pf-contact-page__lead': ['Kontaktieren Sie unser Team, um Ihre Anliegen zu besprechen und ein Erstgespräch zu vereinbaren.'],
    '.pf-contact-form__heading h2': ['Senden Sie uns eine Nachricht'],
    '.pf-contact-form__heading p': ['Mit einem Stern gekennzeichnete Felder sind Pflichtfelder.'],
    '.pf-contact-form label[for]': ['Vor- und Nachname *', 'E-Mail-Adresse *', 'Telefon', 'Betreff Ihrer Anfrage *', 'Ihre Nachricht *'],
    '.pf-contact-form select option': ['Bitte wählen Sie ein Thema', 'Lohnbuchhaltung', 'Buchhaltung', 'Steuern', 'Wirtschaftsrecht', 'Revision und Kostenrechnung', 'Rechnungsstellung und Administration', 'Sonstige Anfrage'],
    '.pf-contact-form__consent span': ['Ich bin damit einverstanden, dass die angegebenen Informationen zur Bearbeitung meiner Anfrage verwendet werden. *'],
    '.pf-contact-form button[type="submit"]': ['Nachricht vorbereiten'],
    '.pf-contact-form__note': ['Ihr E-Mail-Programm wird mit Ihrer vorbereiteten Anfrage geöffnet.'],
    '.pf-contact-details .pf-eyebrow': ['Kontakt'],
    '.pf-contact-details h2': ['Fiduciaire Pfister'],
    '.pf-contact-details address': ['Chemin de la Vallombreuse 5<br>1004 Lausanne<br>Schweiz'],
    '.pf-contact-details__directions': ['Route in Google Maps öffnen'],
    'htmlTitle': ['Fiduciaire Pfister — Ihre finanzielle Sicherheit'],
    'htmlDescription': ['Fiduciaire Pfister in Lausanne: Buchhaltung, Steuern, Lohnverwaltung und Unternehmensberatung.'],
    'contactPageTitle': ['Kontakt — Fiduciaire Pfister'],
    'contactPageDescription': ['Kontaktieren Sie Fiduciaire Pfister in Lausanne für Buchhaltung, Steuern, Lohn und Unternehmensberatung.'],
    'mapTitle': ['Google Maps — Fiduciaire Pfister in Lausanne'],
    'menuLabel': ['Menü öffnen', 'Menü schliessen'],
    'languageLabel': ['Sprache wechseln'],
    'navLabel': ['Hauptnavigation'],
    'showPages': ['Seiten anzeigen', 'Seiten ausblenden']
  },
  it: {
    '.pf-nav-link': ['Benvenuti', 'Le nostre offerte', 'Creazione d’impresa', 'Domiciliazione', 'Chi siamo', 'Contatti'],
    '.pf-submenu a': ['Contabilità', 'Fiscalità', 'Salari', 'Gestione aziendale', 'Revisione'],
    '.pf-hero .pf-eyebrow': ['BENVENUTI PRESSO FIDUCIAIRE PFISTER E FIDUCIAIRE A–Z SOLUTIONS SÀRL'],
    '.pf-hero h1': ['Padroneggiate le regole fiscali svizzere e anticipate ogni mossa per consolidare la vostra crescita.'],
    '.pf-hero__quote': ['« In finanza come negli scacchi, la fortuna non esiste. Solo la strategia vince. »'],
    '.pf-hero__actions .pf-button': ['Scoprite i nostri servizi'],
    '.pf-hero__actions .pf-text-link': ['Per saperne di più'],
    '.pf-trust h2': ['Competenza e conformità per la vostra tranquillità.'],
    '.pf-trust__promise': ['La vostra crescita, il nostro rigore. Zero multe, 100% ottimizzato.'],
    '.pf-trust h3': ['Perché sceglierci?'],
    '.pf-trust__content > p:last-child': ['Contabilità automatizzata, <strong>controllata al 100% dai nostri esperti</strong>.'],
    '.pf-section-heading .pf-eyebrow': ['I nostri servizi', 'I nostri strumenti'],
    '.pf-expertise .pf-section-heading h2': ['Una competenza completa <em>al vostro servizio</em>'],
    '.pf-expertise .pf-section-heading > p:last-child': ['Un supporto rigoroso per le vostre esigenze contabili, fiscali, salariali e amministrative.'],
    '.pf-expertise-card h3': ['Paghe', 'Contabilità', 'Fiscalità', 'Diritto commerciale', 'Revisione e contabilità analitica', 'Fatturazione e amministrazione'],
    '.pf-expertise-card p': [
      'Gestione delle buste paga. Esternalizzate l’amministrazione delle risorse umane: dichiarazioni, calcoli e certificati.',
      'Registrazione, scadenziario e pagamento dei fornitori, chiusura e controllo dei vostri conti.',
      'Dichiarazioni fiscali per persone fisiche e giuridiche, IVA, reclami e rappresentanza presso l’amministrazione fiscale.',
      'Consulenza e quadro giuridico, salari e contratti. Supporto durante i controlli fiscali e le verifiche dei servizi per l’impiego e dei cantieri.',
      'Oltre ai numeri, trasformiamo i vostri dati finanziari in leve di crescita. Una visione chiara per gestire la vostra impresa con precisione.',
      'Fatture QR personalizzate con il vostro logo, organizzazione e configurazione dei software.'
    ],
    '.pf-expertise-card .pf-text-link': ['Parliamo di questo servizio'],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['I nostri strumenti'],
    '.pf-tools .pf-section-heading h2': ['Software efficienti al vostro servizio'],
    '.pf-tools__capabilities span': ['Contabilità digitale', 'Fatture QR', 'Gestione HR'],
    '.pf-tools__more': ['E molto altro!'],
    '.pf-about .pf-eyebrow': ['Chi siamo'],
    '.pf-about h2': ['Un accompagnamento attento, <em>in ogni fase.</em>'],
    '.pf-about__copy': ['Il nostro team unisce competenza tecnica e comprensione delle vostre sfide. Vi accompagniamo in revisione, contabilità, paghe, fiscalità e consulenza strategica, che stiate avviando un’impresa o desideriate gestire meglio la vostra attività.'],
    '.pf-about .pf-text-link': ['Parliamo delle vostre esigenze'],
    '.pf-testimonials__heading .pf-eyebrow': ['Testimonianze dei clienti'],
    '.pf-testimonials__heading h2': ['La fiducia dei nostri clienti, <em>il nostro riferimento più prezioso.</em>'],
    '.pf-testimonial__quote': ['La mia gestione delle paghe costa meno di un dipendente a tempo parziale. Finalmente posso concentrarmi sul mio mestiere!', 'Incontrare Fiduciaire Pfister è stata una liberazione.', 'Sono diventati indispensabili, ben oltre la semplice tenuta dei conti.'],
    '.pf-testimonial__details summary': ['Leggi la testimonianza completa'],
    '.pf-testimonial__details > div > p': [
      'Prima, il 28 del mese era una corsa frenetica. Con la mia segretaria facevamo fatica a calcolare ore e assenze, dichiarare malattie e incidenti, gestire gli assegni, i salari e i contributi sociali. Perdevamo un’intera giornata ogni mese, con il timore costante di commettere un errore.',
      'La vostra fiduciaria ha risolto tutti questi problemi. Ora tutto è gestito con precisione e serenità. Ho ritrovato tempo per la mia azienda e per i miei clienti.',
      'Per ogni domanda ricevo una risposta rapida e chiara; le questioni urgenti vengono risolte il giorno stesso.',
      'Ascolto attento e capacità di anticipare: il mio consulente non si limita a rispondere, ma prevede le mie necessità e mi guida nelle decisioni.'
    ],
    '.pf-testimonial__person span': ['Ristoratore', 'Fondatrice di un’agenzia digitale'],
    '.pf-testimonials__cta h3': ['Parliamo del vostro progetto?'],
    '.pf-testimonials__cta p': ['Il nostro team vi accompagna con soluzioni adatte alla vostra situazione e ai vostri obiettivi.'],
    '.pf-testimonials__cta .pf-button': ['Contattateci'],
    '.pf-cta__content h2': ['PARLIAMO DEI VOSTRI PROGETTI'],
    '.pf-cta__intro': ['Contattateci per un primo colloquio gratuito e scoprite come possiamo accompagnarvi.'],
    '.pf-cta__phone span': ['oppure'],
    '.pf-footer__tagline': ['Fiduciaire Pfister e Fiduciaire A–Z Solutions Sàrl'],
    '.pf-footer .row > div:nth-child(2) h2': ['Navigazione'],
    '.pf-footer__links li a': ['I nostri servizi', 'Chi siamo', 'Contatti', '+41 21 218 41 28', '+41 78 401 20 83'],
    '.pf-footer .row > div:nth-child(3) .pf-footer__links li:last-child': ['Losanna, Svizzera'],
    '.pf-footer .row > div:nth-child(3) h2': ['Contatti'],
    '.pf-footer__bottom > a': ['Torna all’inizio ↑'],
    '.pf-contact-page__eyebrow': ['A vostra disposizione'],
    '.pf-contact-page__title': ['Parliamo della vostra situazione'],
    '.pf-contact-page__lead': ['Contattate il nostro team per parlare delle vostre esigenze e fissare un primo colloquio.'],
    '.pf-contact-form__heading h2': ['Inviateci un messaggio'],
    '.pf-contact-form__heading p': ['I campi contrassegnati da un asterisco sono obbligatori.'],
    '.pf-contact-form label[for]': ['Nome e cognome *', 'Indirizzo e-mail *', 'Telefono', 'Oggetto della richiesta *', 'Il vostro messaggio *'],
    '.pf-contact-form select option': ['Scegliete un argomento', 'Paghe', 'Contabilità', 'Fiscalità', 'Diritto commerciale', 'Revisione e contabilità analitica', 'Fatturazione e amministrazione', 'Altra richiesta'],
    '.pf-contact-form__consent span': ['Accetto che le informazioni fornite siano utilizzate per gestire la mia richiesta. *'],
    '.pf-contact-form button[type="submit"]': ['Prepara il messaggio'],
    '.pf-contact-form__note': ['Si aprirà la vostra applicazione di posta con la richiesta pronta per l’invio.'],
    '.pf-contact-details .pf-eyebrow': ['Recapiti'],
    '.pf-contact-details h2': ['Fiduciaire Pfister'],
    '.pf-contact-details address': ['Chemin de la Vallombreuse 5<br>1004 Losanna<br>Svizzera'],
    '.pf-contact-details__directions': ['Apri il percorso in Google Maps'],
    'htmlTitle': ['Fiduciaire Pfister — La vostra tranquillità finanziaria'],
    'htmlDescription': ['Fiduciaire Pfister a Losanna: contabilità, fiscalità, gestione delle paghe e consulenza aziendale.'],
    'contactPageTitle': ['Contatti — Fiduciaire Pfister'],
    'contactPageDescription': ['Contattate Fiduciaire Pfister a Losanna per contabilità, fiscalità, paghe e consulenza.'],
    'mapTitle': ['Google Maps — Fiduciaire Pfister a Losanna'],
    'menuLabel': ['Apri il menu', 'Chiudi il menu'],
    'languageLabel': ['Cambia lingua'],
    'navLabel': ['Navigazione principale'],
    'showPages': ['Mostra le pagine', 'Nascondi le pagine']
  },
  es: {
    '.pf-nav-link': ['Bienvenida', 'Nuestros servicios', 'Creación de empresas', 'Domiciliación', 'Sobre nosotros', 'Contacto'],
    '.pf-submenu a': ['Contabilidad', 'Fiscalidad', 'Nóminas', 'Gestión empresarial', 'Auditoría'],
    '.pf-hero .pf-eyebrow': ['BIENVENIDOS A FIDUCIAIRE PFISTER Y FIDUCIAIRE A–Z SOLUTIONS SÀRL'],
    '.pf-hero h1': ['Domine las normas fiscales suizas y anticipe cada movimiento para proteger su crecimiento.'],
    '.pf-hero__quote': ['« En finanzas, como en el ajedrez, no existe la suerte. Solo gana la estrategia. »'],
    '.pf-hero__actions .pf-button': ['Descubra nuestros servicios'],
    '.pf-hero__actions .pf-text-link': ['Más información'],
    '.pf-trust h2': ['Experiencia y cumplimiento al servicio de su tranquilidad.'],
    '.pf-trust__promise': ['Su crecimiento, nuestro rigor. Cero multas, 100 % optimizado.'],
    '.pf-trust h3': ['¿Por qué elegirnos?'],
    '.pf-trust__content > p:last-child': ['Contabilidad automatizada, <strong>revisada al 100 % por nuestros expertos</strong>.'],
    '.pf-section-heading .pf-eyebrow': ['Nuestros servicios', 'Nuestras herramientas'],
    '.pf-expertise .pf-section-heading h2': ['Experiencia integral <em>a su servicio</em>'],
    '.pf-expertise .pf-section-heading > p:last-child': ['Asesoramiento riguroso para sus necesidades contables, fiscales, salariales y administrativas.'],
    '.pf-expertise-card h3': ['Nóminas', 'Contabilidad', 'Fiscalidad', 'Derecho mercantil', 'Auditoría y contabilidad analítica', 'Facturación y administración'],
    '.pf-expertise-card p': [
      'Gestión de nóminas. Externalice la administración de RR. HH.: declaraciones, cálculos y certificados.',
      'Registro, calendario de vencimientos y pago a proveedores, cierre y control de sus cuentas.',
      'Declaraciones de personas físicas y jurídicas, IVA, reclamaciones y representación ante la administración tributaria.',
      'Asesoramiento y marco legal, salarios y contratos. Apoyo durante inspecciones fiscales y controles de los servicios de empleo y de obras.',
      'Convertimos sus datos financieros en oportunidades de crecimiento. Obtenga una visión clara para dirigir su empresa con precisión.',
      'Facturas QR a medida con su logotipo, organización e instalación de programas.'
    ],
    '.pf-expertise-card .pf-text-link': ['Hablemos de este servicio'],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['Nuestras herramientas'],
    '.pf-tools .pf-section-heading h2': ['Software eficiente a su servicio'],
    '.pf-tools__capabilities span': ['Contabilidad digital', 'Facturas QR', 'Gestión de RR. HH.'],
    '.pf-tools__more': ['¡Y mucho más!'],
    '.pf-about .pf-eyebrow': ['Sobre nosotros'],
    '.pf-about h2': ['Un acompañamiento atento, <em>en cada etapa.</em>'],
    '.pf-about__copy': ['Nuestro equipo combina experiencia técnica y comprensión de sus retos. Le acompañamos en auditoría, contabilidad, nóminas, fiscalidad y asesoramiento estratégico, tanto si está creando su empresa como si desea gestionar mejor su actividad.'],
    '.pf-about .pf-text-link': ['Hablemos de sus necesidades'],
    '.pf-testimonials__heading .pf-eyebrow': ['Opiniones de clientes'],
    '.pf-testimonials__heading h2': ['La confianza de nuestros clientes, <em>nuestra mejor referencia.</em>'],
    '.pf-testimonial__quote': ['Gestionar mi nómina cuesta menos que contratar a alguien a tiempo parcial. ¡Por fin puedo centrarme en mi trabajo!', 'Conocer a Fiduciaire Pfister fue una liberación.', 'Se han vuelto indispensables, mucho más allá de llevar la contabilidad.'],
    '.pf-testimonial__details summary': ['Leer el testimonio completo'],
    '.pf-testimonial__details > div > p': [
      'Antes, el día 28 de cada mes era una carrera frenética. Mi secretaria y yo teníamos dificultades para calcular horas y ausencias, declarar enfermedades y accidentes, gestionar subsidios, salarios y cotizaciones sociales. Perdíamos un día entero cada mes y temíamos cometer un error.',
      'Su asesoría fiduciaria resolvió todos estos problemas. Ahora todo se gestiona con precisión y tranquilidad. He recuperado tiempo para mi empresa y mis clientes.',
      'Siempre recibo una respuesta rápida y clara, y las consultas urgentes se resuelven el mismo día.',
      'Escucha y anticipación: mi asesor no solo responde, también prevé mis necesidades y me guía en mis decisiones.'
    ],
    '.pf-testimonial__person span': ['Restaurador', 'Fundadora de una agencia digital'],
    '.pf-testimonials__cta h3': ['¿Hablamos de su proyecto?'],
    '.pf-testimonials__cta p': ['Nuestro equipo le acompaña con soluciones adaptadas a su situación y sus objetivos.'],
    '.pf-testimonials__cta .pf-button': ['Contáctenos'],
    '.pf-cta__content h2': ['HABLEMOS DE SUS PROYECTOS'],
    '.pf-cta__intro': ['Contáctenos para una primera reunión gratuita y descubra cómo podemos ayudarle.'],
    '.pf-cta__phone span': ['o'],
    '.pf-footer__tagline': ['Fiduciaire Pfister y Fiduciaire A–Z Solutions Sàrl'],
    '.pf-footer .row > div:nth-child(2) h2': ['Navegación'],
    '.pf-footer__links li a': ['Nuestros servicios', 'Sobre nosotros', 'Contacto', '+41 21 218 41 28', '+41 78 401 20 83'],
    '.pf-footer .row > div:nth-child(3) .pf-footer__links li:last-child': ['Lausana, Suiza'],
    '.pf-footer .row > div:nth-child(3) h2': ['Contacto'],
    '.pf-footer__bottom > a': ['Volver arriba ↑'],
    '.pf-contact-page__eyebrow': ['A su disposición'],
    '.pf-contact-page__title': ['Hablemos de su situación'],
    '.pf-contact-page__lead': ['Contacte con nuestro equipo para hablar de sus necesidades y concertar una primera reunión.'],
    '.pf-contact-form__heading h2': ['Envíenos un mensaje'],
    '.pf-contact-form__heading p': ['Los campos marcados con un asterisco son obligatorios.'],
    '.pf-contact-form label[for]': ['Nombre y apellidos *', 'Correo electrónico *', 'Teléfono', 'Asunto de su consulta *', 'Su mensaje *'],
    '.pf-contact-form select option': ['Elija un asunto', 'Nóminas', 'Contabilidad', 'Fiscalidad', 'Derecho mercantil', 'Auditoría y contabilidad analítica', 'Facturación y administración', 'Otra consulta'],
    '.pf-contact-form__consent span': ['Acepto que la información facilitada se utilice para gestionar mi consulta. *'],
    '.pf-contact-form button[type="submit"]': ['Preparar mi mensaje'],
    '.pf-contact-form__note': ['Se abrirá su aplicación de correo con la consulta lista para enviar.'],
    '.pf-contact-details .pf-eyebrow': ['Datos de contacto'],
    '.pf-contact-details h2': ['Fiduciaire Pfister'],
    '.pf-contact-details address': ['Chemin de la Vallombreuse 5<br>1004 Lausana<br>Suiza'],
    '.pf-contact-details__directions': ['Abrir ruta en Google Maps'],
    'htmlTitle': ['Fiduciaire Pfister — Su tranquilidad financiera'],
    'htmlDescription': ['Fiduciaire Pfister en Lausana: contabilidad, fiscalidad, nóminas y asesoramiento empresarial.'],
    'contactPageTitle': ['Contacto — Fiduciaire Pfister'],
    'contactPageDescription': ['Contacte con Fiduciaire Pfister en Lausana para contabilidad, fiscalidad, nóminas y asesoramiento.'],
    'mapTitle': ['Google Maps — Fiduciaire Pfister en Lausana'],
    'menuLabel': ['Abrir menú', 'Cerrar menú'],
    'languageLabel': ['Cambiar idioma'],
    'navLabel': ['Navegación principal'],
    'showPages': ['Mostrar páginas', 'Ocultar páginas']
  },
  pt: {
    '.pf-nav-link': ['Bem-vindo', 'As nossas ofertas', 'Criação de empresa', 'Domiciliação', 'Sobre nós', 'Contacto'],
    '.pf-submenu a': ['Contabilidade', 'Fiscalidade', 'Salários', 'Gestão empresarial', 'Auditoria'],
    '.pf-hero .pf-eyebrow': ['BEM-VINDO À FIDUCIAIRE PFISTER E FIDUCIAIRE A–Z SOLUTIONS SÀRL'],
    '.pf-hero h1': ['Domine as regras fiscais suíças e antecipe cada movimento para proteger o seu crescimento.'],
    '.pf-hero__quote': ['« Nas finanças, como no xadrez, não existe sorte. Só a estratégia vence. »'],
    '.pf-hero__actions .pf-button': ['Descubra os nossos serviços'],
    '.pf-hero__actions .pf-text-link': ['Saiba mais'],
    '.pf-trust h2': ['Experiência e conformidade ao serviço da sua tranquilidade.'],
    '.pf-trust__promise': ['O seu crescimento, o nosso rigor. Zero multas, 100% otimizado.'],
    '.pf-trust h3': ['Porquê escolher-nos?'],
    '.pf-trust__content > p:last-child': ['Contabilidade automatizada, <strong>100% controlada pelos nossos especialistas</strong>.'],
    '.pf-section-heading .pf-eyebrow': ['Os nossos serviços', 'As nossas ferramentas'],
    '.pf-expertise .pf-section-heading h2': ['Experiência completa <em>ao seu serviço</em>'],
    '.pf-expertise .pf-section-heading > p:last-child': ['Acompanhamento rigoroso para as suas necessidades contabilísticas, fiscais, salariais e administrativas.'],
    '.pf-expertise-card h3': ['Salários', 'Contabilidade', 'Fiscalidade', 'Direito empresarial', 'Auditoria e contabilidade analítica', 'Faturação e administração'],
    '.pf-expertise-card p': [
      'Gestão de recibos de vencimento. Externalize a administração de RH: declarações, cálculos e certificados.',
      'Registos, calendário de pagamentos e pagamento a fornecedores, encerramento e controlo das suas contas.',
      'Declarações de pessoas singulares e coletivas, IVA, reclamações e representação junto da administração fiscal.',
      'Aconselhamento e enquadramento legal, salários e contratos. Apoio durante inspeções fiscais e controlos dos serviços de emprego e das obras.',
      'Transformamos os seus dados financeiros em oportunidades de crescimento. Tenha uma visão clara para gerir a sua empresa com precisão.',
      'Faturas QR personalizadas com o seu logótipo, organização e configuração de software.'
    ],
    '.pf-expertise-card .pf-text-link': ['Vamos falar deste serviço'],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['As nossas ferramentas'],
    '.pf-tools .pf-section-heading h2': ['Software eficiente ao seu serviço'],
    '.pf-tools__capabilities span': ['Contabilidade digital', 'Faturas QR', 'Gestão de RH'],
    '.pf-tools__more': ['E muito mais!'],
    '.pf-about .pf-eyebrow': ['Sobre nós'],
    '.pf-about h2': ['Um acompanhamento atento, <em>em cada etapa.</em>'],
    '.pf-about__copy': ['A nossa equipa reúne experiência técnica e compreensão dos seus desafios. Acompanhamos a sua empresa em auditoria, contabilidade, salários, fiscalidade e aconselhamento estratégico, quer esteja a iniciar a atividade ou queira geri-la melhor.'],
    '.pf-about .pf-text-link': ['Vamos conversar sobre as suas necessidades'],
    '.pf-testimonials__heading .pf-eyebrow': ['Testemunhos de clientes'],
    '.pf-testimonials__heading h2': ['A confiança dos nossos clientes, <em>a nossa melhor referência.</em>'],
    '.pf-testimonial__quote': ['A gestão dos meus salários custa menos do que um trabalhador a tempo parcial. Finalmente, posso concentrar-me no meu negócio!', 'Conhecer a Fiduciaire Pfister foi uma libertação.', 'Tornaram-se indispensáveis, muito além da simples contabilidade.'],
    '.pf-testimonial__details summary': ['Ler o testemunho completo'],
    '.pf-testimonial__details > div > p': [
      'Antes, o dia 28 de cada mês era uma correria. Eu e a minha secretária tínhamos dificuldade em calcular horas e ausências, declarar doenças e acidentes, tratar dos abonos, salários e contribuições sociais. Perdíamos um dia inteiro por mês e vivíamos com o receio de cometer um erro.',
      'A vossa fiduciária resolveu todos estes problemas. Agora, tudo é tratado com precisão e tranquilidade. Tenho mais tempo para a minha empresa e para os meus clientes.',
      'Recebo sempre uma resposta rápida e clara; as questões urgentes são resolvidas no próprio dia.',
      'Escuta e antecipação: o meu consultor não se limita a responder, antecipa as minhas necessidades e orienta as minhas decisões.'
    ],
    '.pf-testimonial__person span': ['Restaurador', 'Fundadora de uma agência digital'],
    '.pf-testimonials__cta h3': ['Vamos conversar sobre o seu projeto?'],
    '.pf-testimonials__cta p': ['A nossa equipa acompanha-o com soluções adaptadas à sua situação e aos seus objetivos.'],
    '.pf-testimonials__cta .pf-button': ['Contacte-nos'],
    '.pf-cta__content h2': ['VAMOS CONVERSAR SOBRE OS SEUS PROJETOS'],
    '.pf-cta__intro': ['Contacte-nos para uma primeira reunião gratuita e descubra como o podemos acompanhar.'],
    '.pf-cta__phone span': ['ou'],
    '.pf-footer__tagline': ['Fiduciaire Pfister e Fiduciaire A–Z Solutions Sàrl'],
    '.pf-footer .row > div:nth-child(2) h2': ['Navegação'],
    '.pf-footer__links li a': ['Os nossos serviços', 'Sobre nós', 'Contacto', '+41 21 218 41 28', '+41 78 401 20 83'],
    '.pf-footer .row > div:nth-child(3) .pf-footer__links li:last-child': ['Lausana, Suíça'],
    '.pf-footer .row > div:nth-child(3) h2': ['Contacto'],
    '.pf-footer__bottom > a': ['Voltar ao início ↑'],
    '.pf-contact-page__eyebrow': ['Ao seu dispor'],
    '.pf-contact-page__title': ['Vamos conversar sobre a sua situação'],
    '.pf-contact-page__lead': ['Contacte a nossa equipa para falar das suas necessidades e marcar uma primeira reunião.'],
    '.pf-contact-form__heading h2': ['Envie-nos uma mensagem'],
    '.pf-contact-form__heading p': ['Os campos assinalados com um asterisco são obrigatórios.'],
    '.pf-contact-form label[for]': ['Nome completo *', 'Endereço de e-mail *', 'Telefone', 'Assunto do pedido *', 'A sua mensagem *'],
    '.pf-contact-form select option': ['Escolha um assunto', 'Salários', 'Contabilidade', 'Fiscalidade', 'Direito empresarial', 'Auditoria e contabilidade analítica', 'Faturação e administração', 'Outro pedido'],
    '.pf-contact-form__consent span': ['Aceito que as informações fornecidas sejam utilizadas para tratar o meu pedido. *'],
    '.pf-contact-form button[type="submit"]': ['Preparar mensagem'],
    '.pf-contact-form__note': ['A sua aplicação de e-mail será aberta com o pedido pronto para enviar.'],
    '.pf-contact-details .pf-eyebrow': ['Contactos'],
    '.pf-contact-details h2': ['Fiduciaire Pfister'],
    '.pf-contact-details address': ['Chemin de la Vallombreuse 5<br>1004 Lausana<br>Suíça'],
    '.pf-contact-details__directions': ['Abrir percurso no Google Maps'],
    'htmlTitle': ['Fiduciaire Pfister — A sua tranquilidade financeira'],
    'htmlDescription': ['Fiduciaire Pfister em Lausana: contabilidade, fiscalidade, gestão salarial e aconselhamento empresarial.'],
    'contactPageTitle': ['Contacto — Fiduciaire Pfister'],
    'contactPageDescription': ['Contacte a Fiduciaire Pfister em Lausana para contabilidade, fiscalidade, salários e aconselhamento.'],
    'mapTitle': ['Google Maps — Fiduciaire Pfister em Lausana'],
    'menuLabel': ['Abrir menu', 'Fechar menu'],
    'languageLabel': ['Alterar idioma'],
    'navLabel': ['Navegação principal'],
    'showPages': ['Mostrar páginas', 'Ocultar páginas']
  },
  ru: {
    '.pf-nav-link': ['Главная', 'Наши услуги', 'Создание компании', 'Юридический адрес', 'О нас', 'Контакты'],
    '.pf-submenu a': ['Бухгалтерия', 'Налогообложение', 'Зарплата', 'Управление бизнесом', 'Аудит'],
    '.pf-hero .pf-eyebrow': ['ДОБРО ПОЖАЛОВАТЬ В FIDUCIAIRE PFISTER И FIDUCIAIRE A–Z SOLUTIONS SÀRL'],
    '.pf-hero h1': ['Разберитесь в налоговых правилах Швейцарии и планируйте каждый шаг для устойчивого роста.'],
    '.pf-hero__quote': ['« В финансах, как и в шахматах, нет удачи. Побеждает только стратегия. »'],
    '.pf-hero__actions .pf-button': ['Наши услуги'],
    '.pf-hero__actions .pf-text-link': ['Подробнее'],
    '.pf-trust h2': ['Профессионализм и соблюдение требований для вашего спокойствия.'],
    '.pf-trust__promise': ['Ваш рост — наша ответственность. Ноль штрафов, 100 % оптимизации.'],
    '.pf-trust h3': ['Почему выбирают нас?'],
    '.pf-trust__content > p:last-child': ['Автоматизированный бухгалтерский учёт, <strong>на 100 % проверенный нашими специалистами</strong>.'],
    '.pf-section-heading .pf-eyebrow': ['Наши услуги', 'Наши инструменты'],
    '.pf-expertise .pf-section-heading h2': ['Комплексная экспертиза <em>для вас</em>'],
    '.pf-expertise .pf-section-heading > p:last-child': ['Надёжная поддержка по вопросам бухгалтерии, налогов, зарплат и администрирования.'],
    '.pf-expertise-card h3': ['Зарплата', 'Бухгалтерия', 'Налоги', 'Коммерческое право', 'Аудит и управленческий учёт', 'Счета и администрирование'],
    '.pf-expertise-card p': [
      'Расчёт заработной платы. Передайте нам кадровое администрирование: отчётность, расчёты и справки.',
      'Ввод данных, график платежей и оплата поставщикам, закрытие и проверка счетов.',
      'Налоговые декларации физических и юридических лиц, НДС, жалобы и представительство в налоговых органах.',
      'Консультации и правовое сопровождение, зарплаты и договоры. Поддержка при налоговых проверках и проверках служб занятости и строительных объектов.',
      'Мы превращаем финансовые данные в возможности для роста. Получите ясную картину для точного управления компанией.',
      'Индивидуальные QR-счета с вашим логотипом, организация процессов и настройка программ.'
    ],
    '.pf-expertise-card .pf-text-link': ['Обсудить эту услугу'],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['Наши инструменты'],
    '.pf-tools .pf-section-heading h2': ['Эффективные программы для вашего бизнеса'],
    '.pf-tools__capabilities span': ['Цифровой бухгалтерский учёт', 'QR-счета', 'Кадровое управление'],
    '.pf-tools__more': ['И многое другое!'],
    '.pf-about .pf-eyebrow': ['О нас'],
    '.pf-about h2': ['Внимательное сопровождение <em>на каждом этапе.</em>'],
    '.pf-about__copy': ['Наша команда сочетает техническую экспертизу с пониманием ваших задач. Мы помогаем с аудитом, бухгалтерией, зарплатами, налогообложением и стратегическими консультациями — при создании компании и дальнейшем развитии бизнеса.'],
    '.pf-about .pf-text-link': ['Обсудим ваши задачи'],
    '.pf-testimonials__heading .pf-eyebrow': ['Отзывы клиентов'],
    '.pf-testimonials__heading h2': ['Доверие клиентов — <em>наша лучшая рекомендация.</em>'],
    '.pf-testimonial__quote': ['Расчёт зарплаты обходится дешевле, чем сотрудник на полставки. Наконец-то я могу сосредоточиться на своём деле!', 'Знакомство с Fiduciaire Pfister стало настоящим облегчением.', 'Они стали незаменимыми и делают гораздо больше, чем просто ведут счета.'],
    '.pf-testimonial__details summary': ['Читать отзыв полностью'],
    '.pf-testimonial__details > div > p': [
      'Раньше 28-е число каждого месяца превращалось в аврал. Мы с секретарём не успевали рассчитывать часы и отсутствия, оформлять болезни и несчастные случаи, пособия, зарплаты и социальные отчисления. Каждый месяц теряли целый день и постоянно боялись ошибиться.',
      'Ваша фидуциарная компания решила все эти проблемы. Теперь всё ведётся точно и спокойно. У меня появилось больше времени для бизнеса и клиентов.',
      'На каждый вопрос я быстро получаю ясный ответ, а срочные вопросы решаются в тот же день.',
      'Внимательное отношение и умение предвидеть: мой консультант не только отвечает на вопросы, но и заранее замечает мои потребности и помогает принимать решения.'
    ],
    '.pf-testimonial__person span': ['Ресторатор', 'Основательница digital-агентства'],
    '.pf-testimonials__cta h3': ['Обсудим ваш проект?'],
    '.pf-testimonials__cta p': ['Наша команда предложит решения с учётом вашей ситуации и целей.'],
    '.pf-testimonials__cta .pf-button': ['Связаться с нами'],
    '.pf-cta__content h2': ['ОБСУДИМ ВАШИ ПРОЕКТЫ'],
    '.pf-cta__intro': ['Свяжитесь с нами, чтобы бесплатно обсудить вашу ситуацию и узнать, чем мы можем помочь.'],
    '.pf-cta__phone span': ['или'],
    '.pf-footer__tagline': ['Fiduciaire Pfister и Fiduciaire A–Z Solutions Sàrl'],
    '.pf-footer .row > div:nth-child(2) h2': ['Навигация'],
    '.pf-footer__links li a': ['Наши услуги', 'О нас', 'Контакты', '+41 21 218 41 28', '+41 78 401 20 83'],
    '.pf-footer .row > div:nth-child(3) .pf-footer__links li:last-child': ['Лозанна, Швейцария'],
    '.pf-footer .row > div:nth-child(3) h2': ['Контакты'],
    '.pf-footer__bottom > a': ['Наверх ↑'],
    '.pf-contact-page__eyebrow': ['Мы готовы помочь'],
    '.pf-contact-page__title': ['Обсудим вашу ситуацию'],
    '.pf-contact-page__lead': ['Свяжитесь с нашей командой, чтобы обсудить ваши задачи и договориться о первой встрече.'],
    '.pf-contact-form__heading h2': ['Напишите нам'],
    '.pf-contact-form__heading p': ['Поля со звёздочкой обязательны для заполнения.'],
    '.pf-contact-form label[for]': ['Имя и фамилия *', 'Электронная почта *', 'Телефон', 'Тема обращения *', 'Ваше сообщение *'],
    '.pf-contact-form select option': ['Выберите тему', 'Зарплата', 'Бухгалтерия', 'Налоги', 'Коммерческое право', 'Аудит и управленческий учёт', 'Счета и администрирование', 'Другой вопрос'],
    '.pf-contact-form__consent span': ['Я согласен(-на), что предоставленная информация будет использована для обработки моего обращения. *'],
    '.pf-contact-form button[type="submit"]': ['Подготовить сообщение'],
    '.pf-contact-form__note': ['Откроется ваша почтовая программа с подготовленным сообщением.'],
    '.pf-contact-details .pf-eyebrow': ['Контактные данные'],
    '.pf-contact-details h2': ['Fiduciaire Pfister'],
    '.pf-contact-details address': ['Chemin de la Vallombreuse 5<br>1004 Лозанна<br>Швейцария'],
    '.pf-contact-details__directions': ['Маршрут в Google Maps'],
    'htmlTitle': ['Fiduciaire Pfister — финансовая уверенность'],
    'htmlDescription': ['Fiduciaire Pfister в Лозанне: бухгалтерия, налоги, расчёт зарплаты и консультации для бизнеса.'],
    'contactPageTitle': ['Контакты — Fiduciaire Pfister'],
    'contactPageDescription': ['Свяжитесь с Fiduciaire Pfister в Лозанне по вопросам бухгалтерии, налогов, зарплаты и консультаций.'],
    'mapTitle': ['Google Maps — Fiduciaire Pfister в Лозанне'],
    'menuLabel': ['Открыть меню', 'Закрыть меню'],
    'languageLabel': ['Изменить язык'],
    'navLabel': ['Основная навигация'],
    'showPages': ['Показать страницы', 'Скрыть страницы']
  }
};

const originalMarkup = new Map();
const originalSalaryMarkup = new Map();
const originalSalaryAttributes = new Map();
const originalTitle = document.title;
const originalLang = document.documentElement.lang;
const originalDescription = document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';

const rememberOriginalMarkup = () => {
  document.querySelectorAll('[data-salary-i18n]').forEach((element) => {
    if (!originalSalaryMarkup.has(element)) originalSalaryMarkup.set(element, element.innerHTML);
  });
  document.querySelectorAll('[data-salary-i18n-attr]').forEach((element) => {
    if (originalSalaryAttributes.has(element)) return;
    const attributes = new Map();
    element.dataset.salaryI18nAttr.split(';').forEach((entry) => {
      const [name] = entry.trim().split(':', 1);
      if (name) attributes.set(name, element.getAttribute(name));
    });
    originalSalaryAttributes.set(element, attributes);
  });

  Object.values(translations).forEach((dictionary) => {
    Object.keys(dictionary).forEach((selector) => {
      if (!selector.startsWith('.')) return;
      document.querySelectorAll(selector).forEach((element) => {
        if (!originalMarkup.has(element)) originalMarkup.set(element, element.innerHTML);
      });
    });
  });
};

const applyLanguage = (language, translatePage) => {
  if (language === 'fr') {
    originalMarkup.forEach((markup, element) => { element.innerHTML = markup; });
    originalSalaryMarkup.forEach((markup, element) => { element.innerHTML = markup; });
    originalSalaryAttributes.forEach((attributes, element) => {
      attributes.forEach((value, name) => {
        if (value === null) element.removeAttribute(name);
        else element.setAttribute(name, value);
      });
    });
    document.documentElement.lang = originalLang;
    document.title = originalTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', originalDescription);
    translatePage?.(language);
    const contactMap = document.querySelector('.pf-contact-map iframe');
    if (contactMap) contactMap.title = 'Carte Google Maps – Fiduciaire Pfister à Lausanne';
    document.querySelector('.pf-language-select')?.setAttribute('aria-label', 'Changer de langue');
    document.querySelector('.pf-header nav')?.setAttribute('aria-label', 'Navigation principale');
    const menuButton = document.querySelector('.pf-menu-toggle');
    menuButton?.setAttribute('aria-label', menuButton?.getAttribute('aria-expanded') === 'true' ? 'Fermer le menu' : 'Ouvrir le menu');
    document.querySelectorAll('.pf-submenu-toggle').forEach((button) => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      const label = button.closest('.pf-nav-item--has-submenu')?.querySelector('.pf-nav-link')?.textContent.trim()
        ?? button.closest('.pf-footer__nav-item--has-submenu')?.querySelector('.pf-footer__nav-parent > a')?.textContent.trim()
        ?? '';
      button.setAttribute('aria-label', `${expanded ? 'Masquer' : 'Afficher'} les pages ${label}`);
    });
    localStorage.setItem('pf-language', 'fr');
    document.dispatchEvent(new CustomEvent('pf:language-change', { detail: { language: 'fr' } }));
    return;
  }
  const dictionary = translations[language];
  if (!dictionary) return;

  Object.entries(dictionary).forEach(([selector, values]) => {
    if (!selector.startsWith('.')) return;
    document.querySelectorAll(selector).forEach((element, index) => {
      const value = values[index];
      if (value === undefined) return;
      if (selector.includes('eyebrow')) {
        const textNode = [...element.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
        if (textNode) textNode.nodeValue = ` ${value} `;
        else element.textContent = value;
      } else {
        element.innerHTML = value;
      }
    });
  });

  if (document.body.dataset.page === 'salary-rh' || translatePage) {
    const salaryDictionary = salaryPageTranslations[language];
    document.querySelectorAll('[data-salary-i18n]').forEach((element) => {
      const value = salaryDictionary?.[element.dataset.salaryI18n];
      if (value !== undefined) element.innerHTML = value;
    });
    document.querySelectorAll('[data-salary-i18n-attr]').forEach((element) => {
      element.dataset.salaryI18nAttr.split(';').forEach((entry) => {
        const [name, key] = entry.trim().split(':');
        const value = salaryDictionary?.[key];
        if (value !== undefined) element.setAttribute(name, value);
      });
    });
  }

  document.documentElement.lang = language;
  const isContactPage = document.body.dataset.page === 'contact';
  const isSalaryPage = document.body.dataset.page === 'salary-rh';
  const salaryDictionary = salaryPageTranslations[language];
  document.title = isContactPage ? dictionary.contactPageTitle[0] : isSalaryPage ? salaryDictionary.title : dictionary.htmlTitle[0];
  document.querySelector('meta[name="description"]')?.setAttribute('content', isContactPage ? dictionary.contactPageDescription[0] : isSalaryPage ? salaryDictionary.description : dictionary.htmlDescription[0]);
  translatePage?.(language);
  const map = document.querySelector('.pf-contact-map iframe');
  if (map) map.title = dictionary.mapTitle[0];

  const select = document.querySelector('.pf-language-select');
  select?.setAttribute('aria-label', dictionary.languageLabel[0]);
  document.querySelector('.pf-header nav')?.setAttribute('aria-label', dictionary.navLabel[0]);
  const menuButton = document.querySelector('.pf-menu-toggle');
  const menuExpanded = menuButton?.getAttribute('aria-expanded') === 'true';
  menuButton?.setAttribute('aria-label', dictionary.menuLabel[menuExpanded ? 1 : 0]);

  document.querySelectorAll('.pf-submenu-toggle').forEach((button) => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    const label = button.closest('.pf-nav-item--has-submenu')?.querySelector('.pf-nav-link')?.textContent.trim()
      ?? button.closest('.pf-footer__nav-item--has-submenu')?.querySelector('.pf-footer__nav-parent > a')?.textContent.trim()
      ?? '';
    button.setAttribute('aria-label', `${dictionary.showPages[expanded ? 1 : 0]} ${label}`);
  });

  localStorage.setItem('pf-language', language);
  document.dispatchEvent(new CustomEvent('pf:language-change', { detail: { language } }));
};

export const setupLanguageSwitcher = (translatePage) => {
  const select = document.querySelector('.pf-language-select');
  if (!select) return;
  rememberOriginalMarkup();
  select.addEventListener('change', () => applyLanguage(select.value, translatePage));

  const savedLanguage = localStorage.getItem('pf-language');
  if (savedLanguage && translations[savedLanguage]) {
    select.value = savedLanguage;
    applyLanguage(savedLanguage, translatePage);
  }
};
