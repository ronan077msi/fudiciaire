import { salaryPageTranslations } from './salaires-rh-translations.js';
import sharedContentLocales from './shared-content-locales.json';
import { createContentTranslator } from './service-language.js';

const translations = {
  en: {
    '.pf-nav-link': ["Welcome", "Accounting", "Taxation", "Tax returns", "HR and Payroll", "Audit", "Offers", "Marketing", "Blog", "Client portal"],
    '.pf-submenu a': ["Business management", "Company formation", "Domiciliation", "Contact", "Sell in Europe"],
    '.pf-footer__nav-parent > a': ['Welcome', 'Our offers', 'Company formation', 'Domiciliation', 'About us', 'Contact', 'Marketing', 'Blog', 'Sell in Europe'],
    '.pf-footer__sublinks a': ["Accounting","Taxation","Tax return","Payroll","Business management","Audit"],
    '.pf-hero h1': ["Fiduciaire Pfister handles your accounting, tax and administrative affairs."],
    '.pf-hero__actions .pf-button': ['Book an appointment'],
    '.pf-hero__actions .pf-text-link': ['Our services'],
    '.pf-trust h2': ['Clear steps and consistent follow-up'],
    '.pf-trust__promise': ["We keep track of your files and tell you which documents to provide or check."],
    '.pf-trust h3': ['Why choose us?'],
    '.pf-trust__description': ["We organise and check your records in our digital accounting tools so you can find your documents more easily."],
    '.pf-trust__quote': ['“In finance, as in chess, there is no such thing as luck. Only strategy wins.”'],
    '.pf-section-heading .pf-eyebrow': ['Our services', 'Our tools'],
    '.pf-expertise .pf-section-heading h2': ['Comprehensive expertise <em>at your service</em>'],
    '.pf-expertise .pf-section-heading > p:last-child': ['We handle your accounting, tax, payroll and administrative affairs within the agreed scope.'],
    '.pf-expertise .pf-expertise-card h3': ['Payroll', 'Accounting', 'Taxation', 'Business law', 'Audit and management accounting', 'Invoicing & administration'],
    '.pf-expertise .pf-expertise-card p': [
      'We prepare payslips and handle payroll calculations, filings and certificates.',
      'We record your transactions and track supplier payments and due dates. We check and close your accounts.',
      'We prepare individual and corporate tax returns and VAT returns. We handle objections and represent you before the tax authorities within the agreed scope.',
      'We advise on the rules governing pay and contracts. We support you during tax audits, in dealings with employment services and during construction site inspections.',
      'We analyse your financial data and explain what drives your results. You have figures you can use to run your business.',
      'We prepare QR invoices with your logo and set up the agreed software to organise your billing.'
    ],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['Our tools'],
    '.pf-tools .pf-section-heading h2': ['Your tools for accounting, invoicing and HR'],
    '.pf-tools__capabilities span': ['Digital accounting', 'QR invoices', 'HR management'],
    '.pf-tools__more': ['And much more!'],
    '.pf-about h2': ["Your accounting and tax advisers in Lausanne"],
    '.pf-about__copy': ["We work with individuals, self-employed professionals and businesses in Switzerland. At our first meeting, we review your situation and priorities."],
    '.pf-about__detail': ["We keep your accounts or prepare your tax return, as agreed. We settle with you how we will follow up."],
    '.pf-about .pf-button': ["Get to know our firm"],
    '.pf-testimonials__heading .pf-eyebrow': ['Client testimonials'],
    '.pf-testimonials__heading h2': ['Our clients’ trust, <em>our finest reference.</em>'],
    '.pf-testimonial__quote': [
      'My payroll is handled for less than the cost of a part-time employee. At last, I can focus on my business!',
      'Meeting Fiduciaire Pfister was a huge relief.',
      'They have become indispensable, going far beyond simply keeping the books.'
    ],
    '.pf-testimonial__details > div > p': [
      'Before, the 28th of each month was a mad rush. My secretary and I struggled to calculate hours and absences, report illnesses and accidents, handle allowances, salaries and social contributions. We lost a whole day every month and constantly worried about making a mistake.',
      'Your fiduciary firm solved all these problems. Everything is now handled with precision and complete peace of mind. I have more time for my business and my clients.',
      'Whenever I have a question, I get a quick, clear answer, and urgent issues are resolved the same day.',
      'They listen and anticipate: my adviser does more than answer questions; they anticipate my needs and guide my decisions.'
    ],
    '.pf-testimonial__person span': ['Restaurant owner', 'Founder of a digital agency'],
    '.pf-testimonials__cta h3': ['Shall we discuss your project?'],
    '.pf-testimonials__cta p': ['We review your situation and goals to agree on the next steps.'],
    '.pf-testimonials__cta .pf-button': ['Contact us'],
    '.pf-cta__content h2': ['LET’S TALK ABOUT YOUR PROJECTS'],
    '.pf-cta__intro': ["Tell us about your project. We review your needs and agree with you on the follow-up."],
    '.pf-cta__phone span': ['or'],
    '.pf-footer .row > div:nth-child(2) h2': ['Navigation'],
    '.pf-footer .row > div:nth-child(3) .pf-footer__links li:last-child': ['Lausanne, Switzerland'],
    '.pf-footer .row > div:nth-child(3) h2': ['Contact'],
    '.pf-footer__bottom > a[href="#accueil"]': ['Back to top ↑'],
    '.pf-contact-page__eyebrow': ['Here to help'],
    '.pf-contact-page__title': ['Let’s discuss your situation'],
    '.pf-contact-page__lead': ['Tell our team what you need. At our first meeting, we review your requirements together.'],
    '.pf-contact-form__heading h2': ['Send us a message'],
    '.pf-contact-form__heading p': ['Fields marked with an asterisk are required.'],
    '.pf-contact-form label[for]': ['Full name *', 'Email address *', 'Telephone', 'Subject of your enquiry *', 'Your message *'],
    '.pf-contact-form select option': ['Choose a subject', 'Payroll', 'Accounting', 'Taxation', 'Business law', 'Audit and management accounting', 'Invoicing and administration', 'Other enquiry', 'Acquisition audit – Nexus Marketing Digital', 'Task automation – Nexus Marketing Digital'],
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
    '.pf-nav-link': ["Willkommen", "Buchhaltung", "Steuern", "Steuererklärung", "Personal und Löhne", "Revision", "Angebote", "Marketing", "Blog", "Kundenportal"],
    '.pf-submenu a': ["Unternehmensführung", "Unternehmensgründung", "Domizilierung", "Kontakt", "In Europa verkaufen"],
    '.pf-footer__nav-parent > a': ['Willkommen', 'Unsere Angebote', 'Unternehmensgründung', 'Domizilierung', 'Über uns', 'Kontakt', 'Marketing', 'Blog', 'In Europa verkaufen'],
    '.pf-footer__sublinks a': ["Buchhaltung","Steuern","Steuererklärung","Lohnbuchhaltung","Unternehmensführung","Revision"],
    '.pf-hero h1': ["Fiduciaire Pfister übernimmt Ihre Buchhaltung sowie Ihre steuerlichen und administrativen Aufgaben."],
    '.pf-hero__actions .pf-button': ['Termin vereinbaren'],
    '.pf-hero__actions .pf-text-link': ['Unsere Leistungen'],
    '.pf-trust h2': ['Klare Abläufe und verlässliche Betreuung'],
    '.pf-trust__promise': ["Wir verfolgen Ihre Dossiers und sagen Ihnen, welche Unterlagen Sie einreichen oder prüfen müssen."],
    '.pf-trust h3': ['Warum sollten Sie uns wählen?'],
    '.pf-trust__description': ["Wir ordnen und prüfen Ihre Belege digital. So finden Sie Ihre Unterlagen leichter wieder."],
    '.pf-trust__quote': ['„In der Finanzwelt wie im Schach gibt es keinen Zufall. Nur die Strategie gewinnt.“'],
    '.pf-section-heading .pf-eyebrow': ['Unsere Dienstleistungen', 'Unsere Tools'],
    '.pf-expertise .pf-section-heading h2': ['Umfassende Fachkompetenz <em>für Sie</em>'],
    '.pf-expertise .pf-section-heading > p:last-child': ['Wir übernehmen Ihre Buchhaltung, Steuern, Lohnabrechnungen und administrativen Aufgaben gemäss den vereinbarten Leistungen.'],
    '.pf-expertise .pf-expertise-card h3': ['Lohnbuchhaltung', 'Buchhaltung', 'Steuern', 'Wirtschaftsrecht', 'Revision und Kostenrechnung', 'Rechnungsstellung & Administration'],
    '.pf-expertise .pf-expertise-card p': [
      'Wir erstellen Lohnabrechnungen und übernehmen Berechnungen, Meldungen und Bescheinigungen.',
      'Wir verbuchen Ihre Geschäftsvorfälle und verfolgen Fälligkeiten und Zahlungen an Lieferanten. Wir prüfen Ihre Konten und schliessen sie ab.',
      'Wir erstellen Steuererklärungen für natürliche und juristische Personen sowie MWST-Abrechnungen. Wir bearbeiten Einsprachen und vertreten Sie gemäss Mandat gegenüber der Steuerverwaltung.',
      'Wir beraten Sie zu den rechtlichen Vorgaben für Löhne und Verträge. Wir begleiten Sie bei Steuerprüfungen, beim Kontakt mit Arbeitsbehörden und bei Baustellenkontrollen.',
      'Wir analysieren Ihre Finanzdaten und erklären, was Ihre Ergebnisse beeinflusst. Damit haben Sie eine Grundlage für die Unternehmensführung.',
      'Wir erstellen QR-Rechnungen mit Ihrem Logo und richten die vereinbarte Software zur Organisation Ihrer Rechnungsstellung ein.'
    ],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['Unsere Tools'],
    '.pf-tools .pf-section-heading h2': ['Ihre Werkzeuge für Buchhaltung, Rechnungsstellung und Personal'],
    '.pf-tools__capabilities span': ['Digitale Buchhaltung', 'QR-Rechnungen', 'HR-Verwaltung'],
    '.pf-tools__more': ['Und vieles mehr!'],
    '.pf-about h2': ["Ihre Treuhandfirma in Lausanne"],
    '.pf-about__copy': ["Wir betreuen Privatpersonen, Selbstständige und Unternehmen in der Schweiz. Beim ersten Gespräch klären wir Ihre Situation und Prioritäten."],
    '.pf-about__detail': ["Je nach Mandat führen wir Ihre Buchhaltung oder erstellen Ihre Steuererklärung. Wir vereinbaren mit Ihnen, wie die Betreuung abläuft."],
    '.pf-about .pf-button': ["Unsere Treuhandfirma kennenlernen"],
    '.pf-testimonials__heading .pf-eyebrow': ['Kundenstimmen'],
    '.pf-testimonials__heading h2': ['Das Vertrauen unserer Kunden ist <em>unsere schönste Referenz.</em>'],
    '.pf-testimonial__quote': [
      'Meine Lohnabrechnung kostet weniger als eine Teilzeitkraft. Endlich kann ich mich auf mein Geschäft konzentrieren!',
      'Die Begegnung mit Fiduciaire Pfister war eine grosse Erleichterung.',
      'Sie sind unverzichtbar geworden und leisten weit mehr als eine einfache Buchführung.'
    ],
    '.pf-testimonial__details > div > p': [
      'Früher war der 28. des Monats ein hektischer Wettlauf. Meine Sekretärin und ich hatten Mühe, Arbeitsstunden und Abwesenheiten zu berechnen, Krankheits- und Unfallfälle zu melden und Zulagen, Löhne und Sozialabgaben abzuwickeln. Jeden Monat ging ein ganzer Arbeitstag verloren, begleitet von der ständigen Sorge, einen Fehler zu machen.',
      'Ihre Treuhandgesellschaft hat all diese Probleme gelöst. Heute wird alles präzise und mit grosser Ruhe erledigt. Ich habe wieder mehr Zeit für mein Unternehmen und meine Kunden.',
      'Bei Fragen erhalte ich rasch eine klare Antwort. Dringende Anliegen werden noch am selben Tag gelöst.',
      'Aufmerksames Zuhören und Weitblick: Mein Berater beantwortet nicht nur Fragen, sondern erkennt meinen Bedarf frühzeitig und unterstützt mich bei meinen Entscheidungen.'
    ],
    '.pf-testimonial__person span': ['Restaurantinhaber', 'Gründerin einer Digitalagentur'],
    '.pf-testimonials__cta h3': ['Sprechen wir über Ihr Vorhaben?'],
    '.pf-testimonials__cta p': ['Wir besprechen Ihre Situation und Ziele und legen die nächsten Schritte fest.'],
    '.pf-testimonials__cta .pf-button': ['Kontaktieren Sie uns'],
    '.pf-cta__content h2': ['SPRECHEN WIR ÜBER IHRE PROJEKTE'],
    '.pf-cta__intro': ["Schildern Sie uns Ihr Vorhaben. Wir klären Ihren Bedarf und vereinbaren mit Ihnen die weitere Betreuung."],
    '.pf-cta__phone span': ['oder'],
    '.pf-footer .row > div:nth-child(2) h2': ['Navigation'],
    '.pf-footer .row > div:nth-child(3) .pf-footer__links li:last-child': ['Lausanne, Schweiz'],
    '.pf-footer .row > div:nth-child(3) h2': ['Kontakt'],
    '.pf-footer__bottom > a[href="#accueil"]': ['Zurück nach oben ↑'],
    '.pf-contact-page__eyebrow': ['Wir sind für Sie da'],
    '.pf-contact-page__title': ['Sprechen wir über Ihre Situation'],
    '.pf-contact-page__lead': ['Schildern Sie unserem Team Ihr Anliegen. Im Erstgespräch klären wir, was Sie benötigen.'],
    '.pf-contact-form__heading h2': ['Senden Sie uns eine Nachricht'],
    '.pf-contact-form__heading p': ['Mit einem Stern gekennzeichnete Felder sind Pflichtfelder.'],
    '.pf-contact-form label[for]': ['Vor- und Nachname *', 'E-Mail-Adresse *', 'Telefon', 'Betreff Ihrer Anfrage *', 'Ihre Nachricht *'],
    '.pf-contact-form select option': ['Bitte wählen Sie ein Thema', 'Lohnbuchhaltung', 'Buchhaltung', 'Steuern', 'Wirtschaftsrecht', 'Revision und Kostenrechnung', 'Rechnungsstellung und Administration', 'Sonstige Anfrage', 'Audit zur Kundengewinnung – Nexus Marketing Digital', 'Aufgabenautomatisierung – Nexus Marketing Digital'],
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
    '.pf-nav-link': ["Benvenuti", "Contabilità", "Fiscalità", "Dichiarazione dei redditi", "Risorse umane e paghe", "Revisione", "Offerte", "Marketing", "Blog", "Area clienti"],
    '.pf-submenu a': ["Gestione aziendale", "Creazione d’impresa", "Domiciliazione", "Contatti", "Vendere in Europa"],
    '.pf-footer__nav-parent > a': ['Benvenuti', 'Le nostre offerte', 'Creazione d’impresa', 'Domiciliazione', 'Chi siamo', 'Contatti', 'Marketing', 'Blog', 'Vendere in Europa'],
    '.pf-footer__sublinks a': ["Contabilità","Fiscalità","Dichiarazione dei redditi","Salari","Gestione aziendale","Revisione"],
    '.pf-hero h1': ["Fiduciaire Pfister si occupa delle vostre pratiche contabili, fiscali e amministrative."],
    '.pf-hero__actions .pf-button': ['Fissa un appuntamento'],
    '.pf-hero__actions .pf-text-link': ['I nostri servizi'],
    '.pf-trust h2': ['Pratiche seguite e passaggi chiari'],
    '.pf-trust__promise': ["Seguiamo le vostre pratiche e vi indichiamo quali documenti fornire o verificare."],
    '.pf-trust h3': ['Perché sceglierci?'],
    '.pf-trust__description': ["Ordiniamo e verifichiamo i giustificativi con i nostri strumenti contabili digitali. Ritrovate i documenti più facilmente."],
    '.pf-trust__quote': ['“In finanza, come negli scacchi, la fortuna non esiste. Solo la strategia vince.”'],
    '.pf-section-heading .pf-eyebrow': ['I nostri servizi', 'I nostri strumenti'],
    '.pf-expertise .pf-section-heading h2': ['Una competenza completa <em>al vostro servizio</em>'],
    '.pf-expertise .pf-section-heading > p:last-child': ['Gestiamo le vostre pratiche contabili, fiscali, salariali e amministrative secondo le prestazioni concordate.'],
    '.pf-expertise .pf-expertise-card h3': ['Paghe', 'Contabilità', 'Fiscalità', 'Diritto commerciale', 'Revisione e contabilità analitica', 'Fatturazione e amministrazione'],
    '.pf-expertise .pf-expertise-card p': [
      'Prepariamo le buste paga e ci occupiamo di calcoli, dichiarazioni e certificati.',
      'Registriamo le operazioni e seguiamo le scadenze e i pagamenti ai fornitori. Verifichiamo e chiudiamo i conti.',
      'Prepariamo le dichiarazioni delle persone fisiche e giuridiche e i rendiconti IVA. Gestiamo i reclami e vi rappresentiamo presso l’amministrazione fiscale secondo il mandato.',
      'Vi consigliamo sulle norme relative a salari e contratti. Vi assistiamo durante i controlli fiscali, le pratiche con i servizi per l’impiego e le ispezioni di cantiere.',
      'Analizziamo i vostri dati finanziari e vi spieghiamo cosa incide sui risultati. Avete riferimenti per dirigere la vostra impresa.',
      'Prepariamo le fatture QR con il vostro logo e configuriamo i software concordati per organizzare la fatturazione.'
    ],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['I nostri strumenti'],
    '.pf-tools .pf-section-heading h2': ['I vostri strumenti per contabilità, fatturazione e risorse umane'],
    '.pf-tools__capabilities span': ['Contabilità digitale', 'Fatture QR', 'Gestione HR'],
    '.pf-tools__more': ['E molto altro!'],
    '.pf-about h2': ["La vostra fiduciaria a Losanna"],
    '.pf-about__copy': ["Assistiamo privati, indipendenti e imprese in Svizzera. Al primo colloquio esaminiamo la vostra situazione e le vostre priorità."],
    '.pf-about__detail': ["Teniamo la vostra contabilità o prepariamo la dichiarazione d’imposta secondo il mandato. Concordiamo con voi come seguire la pratica."],
    '.pf-about .pf-button': ["Scopri il nostro studio"],
    '.pf-testimonials__heading .pf-eyebrow': ['Testimonianze dei clienti'],
    '.pf-testimonials__heading h2': ['La fiducia dei nostri clienti, <em>il nostro riferimento più prezioso.</em>'],
    '.pf-testimonial__quote': ['La mia gestione delle paghe costa meno di un dipendente a tempo parziale. Finalmente posso concentrarmi sul mio mestiere!', 'Incontrare Fiduciaire Pfister è stata una liberazione.', 'Sono diventati indispensabili, ben oltre la semplice tenuta dei conti.'],
    '.pf-testimonial__details > div > p': [
      'Prima, il 28 del mese era una corsa frenetica. Con la mia segretaria facevamo fatica a calcolare ore e assenze, dichiarare malattie e incidenti, gestire gli assegni, i salari e i contributi sociali. Perdevamo un’intera giornata ogni mese, con il timore costante di commettere un errore.',
      'La vostra fiduciaria ha risolto tutti questi problemi. Ora tutto è gestito con precisione e serenità. Ho ritrovato tempo per la mia azienda e per i miei clienti.',
      'Per ogni domanda ricevo una risposta rapida e chiara; le questioni urgenti vengono risolte il giorno stesso.',
      'Ascolto attento e capacità di anticipare: il mio consulente non si limita a rispondere, ma prevede le mie necessità e mi guida nelle decisioni.'
    ],
    '.pf-testimonial__person span': ['Ristoratore', 'Fondatrice di un’agenzia digitale'],
    '.pf-testimonials__cta h3': ['Parliamo del vostro progetto?'],
    '.pf-testimonials__cta p': ['Facciamo il punto sulla vostra situazione e sui vostri obiettivi per definire i prossimi passi.'],
    '.pf-testimonials__cta .pf-button': ['Contattateci'],
    '.pf-cta__content h2': ['PARLIAMO DEI VOSTRI PROGETTI'],
    '.pf-cta__intro': ["Presentateci il vostro progetto. Esaminiamo le esigenze e definiamo con voi il seguito."],
    '.pf-cta__phone span': ['oppure'],
    '.pf-footer .row > div:nth-child(2) h2': ['Navigazione'],
    '.pf-footer .row > div:nth-child(3) .pf-footer__links li:last-child': ['Losanna, Svizzera'],
    '.pf-footer .row > div:nth-child(3) h2': ['Contatti'],
    '.pf-footer__bottom > a[href="#accueil"]': ['Torna all’inizio ↑'],
    '.pf-contact-page__eyebrow': ['A vostra disposizione'],
    '.pf-contact-page__title': ['Parliamo della vostra situazione'],
    '.pf-contact-page__lead': ['Esponete la vostra richiesta al nostro team. Valutiamo insieme le vostre esigenze durante un primo colloquio.'],
    '.pf-contact-form__heading h2': ['Inviateci un messaggio'],
    '.pf-contact-form__heading p': ['I campi contrassegnati da un asterisco sono obbligatori.'],
    '.pf-contact-form label[for]': ['Nome e cognome *', 'Indirizzo e-mail *', 'Telefono', 'Oggetto della richiesta *', 'Il vostro messaggio *'],
    '.pf-contact-form select option': ['Scegliete un argomento', 'Paghe', 'Contabilità', 'Fiscalità', 'Diritto commerciale', 'Revisione e contabilità analitica', 'Fatturazione e amministrazione', 'Altra richiesta', 'Audit di acquisizione clienti – Nexus Marketing Digital', 'Automazione delle attività – Nexus Marketing Digital'],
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
    '.pf-nav-link': ["Bienvenida", "Contabilidad", "Fiscalidad", "Declaración de impuestos", "RR. HH. y nóminas", "Auditoría", "Ofertas", "Marketing", "Blog", "Portal de clientes"],
    '.pf-submenu a': ["Gestión empresarial", "Creación de empresas", "Domiciliación", "Contacto", "Vender en Europa"],
    '.pf-footer__nav-parent > a': ['Bienvenida', 'Nuestros servicios', 'Creación de empresas', 'Domiciliación', 'Sobre nosotros', 'Contacto', 'Marketing', 'Blog', 'Vender en Europa'],
    '.pf-footer__sublinks a': ["Contabilidad","Fiscalidad","Declaración de impuestos","Nóminas","Gestión empresarial","Auditoría"],
    '.pf-hero h1': ["Fiduciaire Pfister se ocupa de sus asuntos contables, fiscales y administrativos."],
    '.pf-hero__actions .pf-button': ['Pide cita'],
    '.pf-hero__actions .pf-text-link': ['Nuestros servicios'],
    '.pf-trust h2': ['Seguimiento de sus expedientes y trámites claros'],
    '.pf-trust__promise': ["Seguimos sus expedientes y le indicamos qué documentos debe aportar o comprobar."],
    '.pf-trust h3': ['¿Por qué elegirnos?'],
    '.pf-trust__description': ["Ordenamos y revisamos sus justificantes en nuestras herramientas de contabilidad digital. Así encuentra sus documentos con más facilidad."],
    '.pf-trust__quote': ['«En finanzas, como en el ajedrez, la suerte no existe. Solo gana la estrategia.»'],
    '.pf-section-heading .pf-eyebrow': ['Nuestros servicios', 'Nuestras herramientas'],
    '.pf-expertise .pf-section-heading h2': ['Experiencia integral <em>a su servicio</em>'],
    '.pf-expertise .pf-section-heading > p:last-child': ['Nos ocupamos de sus asuntos contables, fiscales, salariales y administrativos según los servicios acordados.'],
    '.pf-expertise .pf-expertise-card h3': ['Nóminas', 'Contabilidad', 'Fiscalidad', 'Derecho mercantil', 'Auditoría y contabilidad analítica', 'Facturación y administración'],
    '.pf-expertise .pf-expertise-card p': [
      'Preparamos las nóminas y gestionamos los cálculos, las declaraciones y los certificados.',
      'Registramos sus operaciones y hacemos seguimiento de los vencimientos y pagos a proveedores. Revisamos y cerramos sus cuentas.',
      'Preparamos las declaraciones de particulares y sociedades y las liquidaciones de IVA. Tramitamos reclamaciones y le representamos ante la administración tributaria conforme al mandato.',
      'Le asesoramos sobre las normas aplicables a salarios y contratos. Le acompañamos en inspecciones fiscales, gestiones ante los servicios de empleo y controles de obra.',
      'Analizamos sus datos financieros y le explicamos qué influye en sus resultados. Así dispone de referencias para dirigir su empresa.',
      'Preparamos facturas QR con su logotipo y configuramos el software acordado para organizar su facturación.'
    ],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['Nuestras herramientas'],
    '.pf-tools .pf-section-heading h2': ['Sus herramientas de contabilidad, facturación y recursos humanos'],
    '.pf-tools__capabilities span': ['Contabilidad digital', 'Facturas QR', 'Gestión de RR. HH.'],
    '.pf-tools__more': ['¡Y mucho más!'],
    '.pf-about h2': ["Su asesoría contable y fiscal en Lausana"],
    '.pf-about__copy': ["Apoyamos a particulares, trabajadores autónomos y empresas en Suiza. En la primera reunión examinamos su situación y sus prioridades."],
    '.pf-about__detail': ["Llevamos sus cuentas o preparamos su declaración de impuestos según el mandato. Acordamos con usted cómo haremos el seguimiento."],
    '.pf-about .pf-button': ["Conozca nuestro despacho"],
    '.pf-testimonials__heading .pf-eyebrow': ['Opiniones de clientes'],
    '.pf-testimonials__heading h2': ['La confianza de nuestros clientes, <em>nuestra mejor referencia.</em>'],
    '.pf-testimonial__quote': ['Gestionar mi nómina cuesta menos que contratar a alguien a tiempo parcial. ¡Por fin puedo centrarme en mi trabajo!', 'Conocer a Fiduciaire Pfister fue una liberación.', 'Se han vuelto indispensables, mucho más allá de llevar la contabilidad.'],
    '.pf-testimonial__details > div > p': [
      'Antes, el día 28 de cada mes era una carrera frenética. Mi secretaria y yo teníamos dificultades para calcular horas y ausencias, declarar enfermedades y accidentes, gestionar subsidios, salarios y cotizaciones sociales. Perdíamos un día entero cada mes y temíamos cometer un error.',
      'Su asesoría fiduciaria resolvió todos estos problemas. Ahora todo se gestiona con precisión y tranquilidad. He recuperado tiempo para mi empresa y mis clientes.',
      'Siempre recibo una respuesta rápida y clara, y las consultas urgentes se resuelven el mismo día.',
      'Escucha y anticipación: mi asesor no solo responde, también prevé mis necesidades y me guía en mis decisiones.'
    ],
    '.pf-testimonial__person span': ['Restaurador', 'Fundadora de una agencia digital'],
    '.pf-testimonials__cta h3': ['¿Hablamos de su proyecto?'],
    '.pf-testimonials__cta p': ['Revisamos su situación y sus objetivos para definir los pasos que conviene dar.'],
    '.pf-testimonials__cta .pf-button': ['Contáctenos'],
    '.pf-cta__content h2': ['HABLEMOS DE SUS PROYECTOS'],
    '.pf-cta__intro': ["Preséntenos su proyecto. Revisamos sus necesidades y acordamos con usted el seguimiento."],
    '.pf-cta__phone span': ['o'],
    '.pf-footer .row > div:nth-child(2) h2': ['Navegación'],
    '.pf-footer .row > div:nth-child(3) .pf-footer__links li:last-child': ['Lausana, Suiza'],
    '.pf-footer .row > div:nth-child(3) h2': ['Contacto'],
    '.pf-footer__bottom > a[href="#accueil"]': ['Volver arriba ↑'],
    '.pf-contact-page__eyebrow': ['A su disposición'],
    '.pf-contact-page__title': ['Hablemos de su situación'],
    '.pf-contact-page__lead': ['Cuéntenos qué necesita. Nuestro equipo revisa su solicitud con usted en una primera reunión.'],
    '.pf-contact-form__heading h2': ['Envíenos un mensaje'],
    '.pf-contact-form__heading p': ['Los campos marcados con un asterisco son obligatorios.'],
    '.pf-contact-form label[for]': ['Nombre y apellidos *', 'Correo electrónico *', 'Teléfono', 'Asunto de su consulta *', 'Su mensaje *'],
    '.pf-contact-form select option': ['Elija un asunto', 'Nóminas', 'Contabilidad', 'Fiscalidad', 'Derecho mercantil', 'Auditoría y contabilidad analítica', 'Facturación y administración', 'Otra consulta', 'Auditoría de captación – Nexus Marketing Digital', 'Automatización de tareas – Nexus Marketing Digital'],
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
    '.pf-nav-link': ["Bem-vindo", "Contabilidade", "Fiscalidade", "Declaração de impostos", "RH e salários", "Auditoria", "Ofertas", "Marketing", "Blogue", "Área de cliente"],
    '.pf-submenu a': ["Gestão empresarial", "Criação de empresa", "Domiciliação", "Contacto", "Vender na Europa"],
    '.pf-footer__nav-parent > a': ['Bem-vindo', 'As nossas ofertas', 'Criação de empresa', 'Domiciliação', 'Sobre nós', 'Contacto', 'Marketing', 'Blogue', 'Vender na Europa'],
    '.pf-footer__sublinks a': ["Contabilidade","Fiscalidade","Declaração de impostos","Salários","Gestão empresarial","Auditoria"],
    '.pf-hero h1': ["A Fiduciaire Pfister trata dos seus assuntos contabilísticos, fiscais e administrativos."],
    '.pf-hero__actions .pf-button': ['Marcar reunião'],
    '.pf-hero__actions .pf-text-link': ['Os nossos serviços'],
    '.pf-trust h2': ['Processos acompanhados e passos claros'],
    '.pf-trust__promise': ["Acompanhamos os seus processos e indicamos os documentos a entregar ou a verificar."],
    '.pf-trust h3': ['Porquê escolher-nos?'],
    '.pf-trust__description': ["Organizamos e verificamos os comprovativos nas nossas ferramentas de contabilidade digital. Assim encontra mais facilmente os seus documentos."],
    '.pf-trust__quote': ['«Em finanças, como no xadrez, a sorte não existe. Só a estratégia vence.»'],
    '.pf-section-heading .pf-eyebrow': ['Os nossos serviços', 'As nossas ferramentas'],
    '.pf-expertise .pf-section-heading h2': ['Experiência completa <em>ao seu serviço</em>'],
    '.pf-expertise .pf-section-heading > p:last-child': ['Tratamos da contabilidade, fiscalidade, processamento salarial e administração de acordo com os serviços acordados.'],
    '.pf-expertise .pf-expertise-card h3': ['Salários', 'Contabilidade', 'Fiscalidade', 'Direito empresarial', 'Auditoria e contabilidade analítica', 'Faturação e administração'],
    '.pf-expertise .pf-expertise-card p': [
      'Preparamos recibos de vencimento e tratamos dos cálculos, das declarações e dos certificados.',
      'Registamos as operações e acompanhamos os prazos e pagamentos a fornecedores. Verificamos e encerramos as contas.',
      'Preparamos as declarações de particulares e empresas e as declarações de IVA. Tratamos das reclamações e representamo-lo junto da administração fiscal nos termos do mandato.',
      'Aconselhamos sobre as normas legais aplicáveis aos salários e contratos. Acompanhamos inspeções fiscais, contactos com os serviços de emprego e inspeções em obras.',
      'Analisamos os dados financeiros e explicamos o que afeta os resultados. Fica com referências para gerir a sua empresa.',
      'Preparamos faturas QR com o seu logótipo e configuramos o software acordado para organizar a faturação.'
    ],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['As nossas ferramentas'],
    '.pf-tools .pf-section-heading h2': ['As suas ferramentas de contabilidade, faturação e recursos humanos'],
    '.pf-tools__capabilities span': ['Contabilidade digital', 'Faturas QR', 'Gestão de RH'],
    '.pf-tools__more': ['E muito mais!'],
    '.pf-about h2': ["A sua consultoria contabilística e fiscal em Lausana"],
    '.pf-about__copy': ["Apoiamos particulares, trabalhadores independentes e empresas na Suíça. Na primeira reunião, analisamos a sua situação e prioridades."],
    '.pf-about__detail': ["Tratamos da contabilidade ou da declaração de impostos de acordo com o mandato. Definimos consigo como será feito o acompanhamento."],
    '.pf-about .pf-button': ["Conheça a nossa empresa"],
    '.pf-testimonials__heading .pf-eyebrow': ['Testemunhos de clientes'],
    '.pf-testimonials__heading h2': ['A confiança dos nossos clientes, <em>a nossa melhor referência.</em>'],
    '.pf-testimonial__quote': ['A gestão dos meus salários custa menos do que um trabalhador a tempo parcial. Finalmente, posso concentrar-me no meu negócio!', 'Conhecer a Fiduciaire Pfister foi uma libertação.', 'Tornaram-se indispensáveis, muito além da simples contabilidade.'],
    '.pf-testimonial__details > div > p': [
      'Antes, o dia 28 de cada mês era uma correria. Eu e a minha secretária tínhamos dificuldade em calcular horas e ausências, declarar doenças e acidentes, tratar dos abonos, salários e contribuições sociais. Perdíamos um dia inteiro por mês e vivíamos com o receio de cometer um erro.',
      'A vossa fiduciária resolveu todos estes problemas. Agora, tudo é tratado com precisão e tranquilidade. Tenho mais tempo para a minha empresa e para os meus clientes.',
      'Recebo sempre uma resposta rápida e clara; as questões urgentes são resolvidas no próprio dia.',
      'Escuta e antecipação: o meu consultor não se limita a responder, antecipa as minhas necessidades e orienta as minhas decisões.'
    ],
    '.pf-testimonial__person span': ['Restaurador', 'Fundadora de uma agência digital'],
    '.pf-testimonials__cta h3': ['Vamos conversar sobre o seu projeto?'],
    '.pf-testimonials__cta p': ['Analisamos a sua situação e os seus objetivos para definir os próximos passos.'],
    '.pf-testimonials__cta .pf-button': ['Contacte-nos'],
    '.pf-cta__content h2': ['VAMOS CONVERSAR SOBRE OS SEUS PROJETOS'],
    '.pf-cta__intro': ["Apresente-nos o seu projeto. Analisamos as suas necessidades e definimos consigo o acompanhamento."],
    '.pf-cta__phone span': ['ou'],
    '.pf-footer .row > div:nth-child(2) h2': ['Navegação'],
    '.pf-footer .row > div:nth-child(3) .pf-footer__links li:last-child': ['Lausana, Suíça'],
    '.pf-footer .row > div:nth-child(3) h2': ['Contacto'],
    '.pf-footer__bottom > a[href="#accueil"]': ['Voltar ao início ↑'],
    '.pf-contact-page__eyebrow': ['Ao seu dispor'],
    '.pf-contact-page__title': ['Vamos conversar sobre a sua situação'],
    '.pf-contact-page__lead': ['Apresente o seu pedido à nossa equipa. Na primeira reunião, analisamos consigo as suas necessidades.'],
    '.pf-contact-form__heading h2': ['Envie-nos uma mensagem'],
    '.pf-contact-form__heading p': ['Os campos assinalados com um asterisco são obrigatórios.'],
    '.pf-contact-form label[for]': ['Nome completo *', 'Endereço de e-mail *', 'Telefone', 'Assunto do pedido *', 'A sua mensagem *'],
    '.pf-contact-form select option': ['Escolha um assunto', 'Salários', 'Contabilidade', 'Fiscalidade', 'Direito empresarial', 'Auditoria e contabilidade analítica', 'Faturação e administração', 'Outro pedido', 'Auditoria de aquisição – Nexus Marketing Digital', 'Automatização de tarefas – Nexus Marketing Digital'],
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
    '.pf-nav-link': ["Главная", "Бухгалтерия", "Налогообложение", "Налоговая декларация", "Кадры и зарплата", "Аудит", "Услуги", "Маркетинг", "Блог", "Личный кабинет"],
    '.pf-submenu a': ["Управление бизнесом", "Создание компании", "Юридический адрес", "Контакты", "Продажи в Европе"],
    '.pf-footer__nav-parent > a': ['Главная', 'Наши услуги', 'Создание компании', 'Юридический адрес', 'О нас', 'Контакты', 'Маркетинг', 'Блог', 'Продажи в Европе'],
    '.pf-footer__sublinks a': ["Бухгалтерия","Налогообложение","Налоговая декларация","Зарплата","Управление бизнесом","Аудит"],
    '.pf-hero h1': ["Fiduciaire Pfister ведёт ваши бухгалтерские, налоговые и административные дела."],
    '.pf-hero__actions .pf-button': ['Записаться на встречу'],
    '.pf-hero__actions .pf-text-link': ['Наши услуги'],
    '.pf-trust h2': ['Понятные шаги и сопровождение ваших дел'],
    '.pf-trust__promise': ["Мы следим за ходом ваших дел и сообщаем, какие документы нужно предоставить или проверить."],
    '.pf-trust h3': ['Почему выбирают нас?'],
    '.pf-trust__description': ["Мы систематизируем и проверяем документы в наших цифровых бухгалтерских инструментах. Так вам проще найти нужный документ."],
    '.pf-trust__quote': ['«В финансах, как и в шахматах, удачи не существует. Побеждает только стратегия.»'],
    '.pf-section-heading .pf-eyebrow': ['Наши услуги', 'Наши инструменты'],
    '.pf-expertise .pf-section-heading h2': ['Комплексная экспертиза <em>для вас</em>'],
    '.pf-expertise .pf-section-heading > p:last-child': ['Мы ведём бухгалтерские, налоговые, зарплатные и административные дела в рамках согласованных услуг.'],
    '.pf-expertise .pf-expertise-card h3': ['Зарплата', 'Бухгалтерия', 'Налоги', 'Коммерческое право', 'Аудит и управленческий учёт', 'Счета и администрирование'],
    '.pf-expertise .pf-expertise-card p': [
      'Мы готовим расчётные листки, выполняем расчёты, оформляем отчётность и справки.',
      'Мы отражаем операции в учёте и следим за сроками и платежами поставщикам. Проверяем счета и закрываем отчётный период.',
      'Мы готовим декларации физических и юридических лиц и отчётность по НДС. Рассматриваем возражения и представляем ваши интересы в налоговых органах согласно поручению.',
      'Мы консультируем по правовым требованиям к оплате труда и договорам. Сопровождаем вас при налоговых проверках, обращениях в службы занятости и проверках на стройплощадках.',
      'Мы анализируем финансовые данные и объясняем, что влияет на ваши результаты. Эти данные помогают управлять компанией.',
      'Мы оформляем счета с QR-кодом и вашим логотипом и настраиваем согласованные программы для выставления счетов.'
    ],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['Наши инструменты'],
    '.pf-tools .pf-section-heading h2': ['Инструменты для бухгалтерии, выставления счетов и работы с персоналом'],
    '.pf-tools__capabilities span': ['Цифровой бухгалтерский учёт', 'QR-счета', 'Кадровое управление'],
    '.pf-tools__more': ['И многое другое!'],
    '.pf-about h2': ["Бухгалтерские и налоговые консультации в Лозанне"],
    '.pf-about__copy': ["Мы работаем с частными лицами, самозанятыми и компаниями в Швейцарии. На первой встрече разбираем вашу ситуацию и приоритеты."],
    '.pf-about__detail': ["По поручению мы ведём ваш учёт или готовим налоговую декларацию. Порядок сопровождения согласуем с вами."],
    '.pf-about .pf-button': ["О нашей компании"],
    '.pf-testimonials__heading .pf-eyebrow': ['Отзывы клиентов'],
    '.pf-testimonials__heading h2': ['Доверие клиентов — <em>наша лучшая рекомендация.</em>'],
    '.pf-testimonial__quote': ['Расчёт зарплаты обходится дешевле, чем сотрудник на полставки. Наконец-то я могу сосредоточиться на своём деле!', 'Знакомство с Fiduciaire Pfister стало настоящим облегчением.', 'Они стали незаменимыми и делают гораздо больше, чем просто ведут счета.'],
    '.pf-testimonial__details > div > p': [
      'Раньше 28-е число каждого месяца превращалось в аврал. Мы с секретарём не успевали рассчитывать часы и отсутствия, оформлять болезни и несчастные случаи, пособия, зарплаты и социальные отчисления. Каждый месяц теряли целый день и постоянно боялись ошибиться.',
      'Ваша фидуциарная компания решила все эти проблемы. Теперь всё ведётся точно и спокойно. У меня появилось больше времени для бизнеса и клиентов.',
      'На каждый вопрос я быстро получаю ясный ответ, а срочные вопросы решаются в тот же день.',
      'Внимательное отношение и умение предвидеть: мой консультант не только отвечает на вопросы, но и заранее замечает мои потребности и помогает принимать решения.'
    ],
    '.pf-testimonial__person span': ['Ресторатор', 'Основательница digital-агентства'],
    '.pf-testimonials__cta h3': ['Обсудим ваш проект?'],
    '.pf-testimonials__cta p': ['Мы обсуждаем вашу ситуацию и цели, чтобы определить дальнейшие шаги.'],
    '.pf-testimonials__cta .pf-button': ['Связаться с нами'],
    '.pf-cta__content h2': ['ОБСУДИМ ВАШИ ПРОЕКТЫ'],
    '.pf-cta__intro': ["Расскажите нам о проекте. Мы рассмотрим ваши потребности и согласуем порядок сопровождения."],
    '.pf-cta__phone span': ['или'],
    '.pf-footer .row > div:nth-child(2) h2': ['Навигация'],
    '.pf-footer .row > div:nth-child(3) .pf-footer__links li:last-child': ['Лозанна, Швейцария'],
    '.pf-footer .row > div:nth-child(3) h2': ['Контакты'],
    '.pf-footer__bottom > a[href="#accueil"]': ['Наверх ↑'],
    '.pf-contact-page__eyebrow': ['Мы готовы помочь'],
    '.pf-contact-page__title': ['Обсудим вашу ситуацию'],
    '.pf-contact-page__lead': ['Передайте свой запрос нашей команде. На первой встрече мы обсудим ваши потребности.'],
    '.pf-contact-form__heading h2': ['Напишите нам'],
    '.pf-contact-form__heading p': ['Поля со звёздочкой обязательны для заполнения.'],
    '.pf-contact-form label[for]': ['Имя и фамилия *', 'Электронная почта *', 'Телефон', 'Тема обращения *', 'Ваше сообщение *'],
    '.pf-contact-form select option': ['Выберите тему', 'Зарплата', 'Бухгалтерия', 'Налоги', 'Коммерческое право', 'Аудит и управленческий учёт', 'Счета и администрирование', 'Другой вопрос', 'Аудит привлечения клиентов – Nexus Marketing Digital', 'Автоматизация задач – Nexus Marketing Digital'],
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
const isMarketingPage = document.body.dataset.page === 'marketing';
const isSharedSelector = (selector) => selector.startsWith('.') &&
  !(isMarketingPage && selector.startsWith('.pf-contact-form'));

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
    Object.entries(dictionary).forEach(([selector, values]) => {
      if (!isSharedSelector(selector)) return;
      document.querySelectorAll(selector).forEach((element, index) => {
        if (values[index] === undefined) return;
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
    document.dispatchEvent(new CustomEvent('pf:language-change', { detail: { language: 'fr' } }));
    return;
  }
  const dictionary = translations[language];
  if (!dictionary) return;

  Object.entries(dictionary).forEach(([selector, values]) => {
    if (!isSharedSelector(selector)) return;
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
  if (!translatePage && !document.querySelector('main[lang]')) {
    document.title = isContactPage ? dictionary.contactPageTitle[0] : isSalaryPage ? salaryDictionary.title : dictionary.htmlTitle[0];
    document.querySelector('meta[name="description"]')?.setAttribute('content', isContactPage ? dictionary.contactPageDescription[0] : isSalaryPage ? salaryDictionary.description : dictionary.htmlDescription[0]);
  }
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

  document.dispatchEvent(new CustomEvent('pf:language-change', { detail: { language } }));
};

export const setupLanguageSwitcher = (translatePage) => {
  const select = document.querySelector('.pf-language-select');
  if (!select) return;
  rememberOriginalMarkup();
  const sharedContent = createContentTranslator(document.querySelector('#app'), sharedContentLocales);
  const switchLanguage = (language) => {
    sharedContent.apply(language);
    applyLanguage(language, translatePage);
  };
  const supported = new Set([...select.options].map(option => option.value)
    .filter(language => language === 'fr' || Object.hasOwn(translations, language)));
  let savedLanguage;
  try {
    savedLanguage = localStorage.getItem('pf-language');
  } catch {
    // The browser may block access to local storage.
  }

  select.addEventListener('change', () => {
    if (!supported.has(select.value)) return;
    try {
      localStorage.setItem('pf-language', select.value);
    } catch {
      // The manual selection still applies to the current page.
    }
    switchLanguage(select.value);
  });

  const preferredLanguages = [...(navigator.languages ?? []), navigator.language];
  const detectedLanguage = preferredLanguages
    .map(locale => locale?.toLowerCase().split('-')[0])
    .find(language => supported.has(language));
  const initialLanguage = supported.has(savedLanguage) ? savedLanguage : detectedLanguage ?? 'fr';
  select.value = initialLanguage;
  if (initialLanguage !== 'fr') switchLanguage(initialLanguage);
};
