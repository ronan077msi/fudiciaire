import { salaryPageTranslations } from './salaires-rh-translations.js';
import sharedContentLocales from './shared-content-locales.json';
import { createContentTranslator } from './service-language.js';

const translations = {
  en: {
    '.pf-nav-link': ['Welcome', 'Company formation and changes', 'Salary', 'Accounting', 'Tax return', 'Partnership', 'Contact', 'Client portal'],
    '.pf-submenu a': ['Accounting', 'Taxation', 'Audit', 'Domiciliation', 'Business management', 'Marketing', 'Blog'],
    '.pf-footer__nav-parent > a': ['Welcome', 'Company formation and changes', 'Our offers', 'About us', 'Marketing', 'Contact', 'Client portal', 'Blog', 'Sell in Europe'],
    '.pf-footer__sublinks a': ['Accounting', 'Taxation', 'Tax return', 'Payroll', 'Audit', 'Domiciliation', 'Business management'],
    '.pf-hero__lead': ['<strong>Since 2017,</strong> our specialists have supported independent professionals and SMEs in Lausanne, Crissier, Geneva and throughout Switzerland (Vaud, Geneva, Valais, Fribourg, Neuchâtel, Bern, Zurich, Basel, Aargau, Zug...).'],
    '.pf-hero__actions .pf-button': ['Book an appointment'],
    '.pf-hero__actions .pf-text-link': ['Our services'],
    '.pf-trust__quote': ['In finance, as in chess, chance does not exist. Only strategy wins.'],
    '.pf-expertise .pf-section-heading h2': ['Our services'],
    '.pf-expertise .pf-expertise-card h3': ['Payroll', 'Accounting', 'Taxation', 'Business law', 'Audit and management accounting', 'Invoicing & administration'],
    '.pf-expertise .pf-expertise-card p': [
      'We calculate salaries, prepare social insurance statements and issue salary certificates.',
      'We record your transactions and track supplier payments and due dates. We check and close your accounts.',
      'We prepare individual and corporate tax returns and VAT returns. We handle objections and represent you before the tax authorities within the agreed scope.',
      'We advise on the rules governing pay and contracts. We support you during tax audits, in dealings with employment services and during construction site inspections.',
      'We analyse your financial data and explain what drives your results. You have figures you can use to run your business.',
      'We prepare QR invoices with your logo and set up the agreed software to organise your billing.'
    ],
    '.pf-commitments h2': ['Our commitments for your peace of mind'],
    '.pf-commitments__collection-intro h3': ['Turnkey accounting: stop sorting your paperwork!'],
    '.pf-commitments__collection-intro p': [
      'Stop spending your evenings or weekends sorting receipts before sending them to your fiduciary. Put everything in a box, binder or envelope: we take care of the rest.',
      'An exclusive service for our clients that saves valuable time and helps prevent delays in your accounting.'
    ],
    '.pf-commitments__collection-steps > h3': ['How does it work?'],
    '.pf-commitments__collection-steps h4': ['Secure collection at a time that suits you', 'Preparation, digitisation and archiving in Switzerland from CHF 15 per month', 'Accounting handover'],
    '.pf-commitments__collection-steps > ol > li > p': [
      'Simply contact us to arrange a collection date and time that suits you. We collect your boxes, binders or envelopes against signature for added security.',
      'We remove staples, digitise and organise all your documents from CHF 15 per month (billed for actual time at CHF 45 per hour).',
      'Once your documents are ready, our accounting team takes over promptly and processes your file as quickly as possible.'
    ],
    '.pf-commitments__collection-assurances p': [
      '<strong>German-speaking Switzerland and nationwide:</strong> 100% digital management (FR / DE) through our secure tools (Winbiz, Crésus, SwissSalary, Microsoft Dynamics 365 Business Central, among others).',
      '<strong>Security and confidentiality:</strong> physical and digital storage exclusively in Switzerland.'
    ],
    '.pf-hero__team-title': ['An experienced, multidisciplinary team'],
    '.pf-hero__team-copy': ['Accountants, payroll managers and tax specialists work closely together under one roof. You benefit from a dedicated contact backed by a full team of specialists, ensuring continuity and accuracy in your file at all times.'],
    '.pf-commitments__list h3': [
      'Full advice and support during audits (VAT, tax, social insurance, employment and collective labour agreements)',
      'Close, people-centred support',
      'Maximum responsiveness, guaranteed deadlines.',
      'Exclusive client service — Collection, scanning and filing (CHF 45.– per hour instead of CHF 90.–)',
      'Financial management, analysis and cost optimisation',
      'Seamless support across Swiss cantons'
    ],
    '.pf-commitments__list p': [
      'You are never alone when dealing with authorities. We know Swiss legal standards and collective labour agreements (CLAs), and actively assist you before, during and after every audit.',
      'We prioritise listening, availability and clear explanations without unnecessary jargon, building a lasting relationship of trust with every business owner.',
      'Your annual accounts, VAT statements and tax returns are delivered on time, without you having to follow up. Zero delays, zero penalties.',
      'No need to sacrifice evenings or weekends to prepare your files or risk fines for late submission. We collect your binders and receipts and provide a dedicated person to scan and automatically file them at the preferential rate of CHF 45.– per hour instead of CHF 90.–. Reserved exclusively for our accounting, payroll and tax clients, this service brings peace of mind without reminders or delays.',
      'We analyse your expenses, identify potential savings and set up management accounting to improve your profitability and cash flow.',
      'Whether you are near our offices (Lausanne, Crissier, Geneva) or based in German-speaking Switzerland (Zurich, Basel, Bern, Aargau, Zug…), we understand cantonal requirements and provide smooth support on site or remotely.'
    ],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['Our tools'],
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
    '.pf-footer .row > div:nth-child(3) h2': ['Contact'],
    '.pf-footer__bottom > a[href="#accueil"]': ['Back to top ↑'],
    '.pf-contact-page__eyebrow': ['Here to help'],
    '.pf-contact-page__title': ['Let’s discuss your situation'],
    '.pf-contact-page__lead': ['Tell our team what you need. At our first meeting, we review your requirements together.'],
    '.pf-contact-form__heading h2': ['Send us a message'],
    '.pf-contact-form__heading p': ['Fields marked with an asterisk are required.'],
    '.pf-contact-form label[for]:not([for="contactCanton"])': ['Full name *', 'Email address *', 'Telephone', 'Subject of your enquiry *', 'Your message *'],
    '.pf-contact-form #contactService option': ['Choose a subject', 'Payroll', 'Accounting', 'Taxation', 'Business law', 'Audit and management accounting', 'Invoicing and administration', 'Other enquiry', 'Self-employed social insurance registration', 'VAT on e-commerce in the EU', 'Acquisition audit – Nexus Marketing Digital', 'Task automation – Nexus Marketing Digital'],
    '.pf-contact-form__consent span': ['I agree that the information provided may be used to process my enquiry. *'],
    '.pf-contact-form button[type="submit"]': ['Prepare my message'],
    '.pf-contact-form__note': ['Your email application will open with your enquiry ready to send.'],
    '.pf-contact-details .pf-eyebrow': ['Contact details'],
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
    '.pf-nav-link': ['Willkommen', 'Gründung und Änderungen', 'Lohn', 'Buchhaltung', 'Steuererklärung', 'Partnerschaft', 'Kontakt', 'Kundenportal'],
    '.pf-submenu a': ['Buchhaltung', 'Steuern', 'Revision', 'Domizilierung', 'Unternehmensführung', 'Marketing', 'Blog'],
    '.pf-footer__nav-parent > a': ['Willkommen', 'Gründung und Änderungen', 'Unsere Angebote', 'Über uns', 'Marketing', 'Kontakt', 'Kundenportal', 'Blog', 'In Europa verkaufen'],
    '.pf-footer__sublinks a': ['Buchhaltung', 'Steuern', 'Steuererklärung', 'Lohnbuchhaltung', 'Revision', 'Domizilierung', 'Unternehmensführung'],
    '.pf-hero__lead': ['<strong>Seit 2017</strong> begleiten unsere Spezialisten Selbstständige und KMU in Lausanne, Crissier, Genf und in der ganzen Schweiz (Waadt, Genf, Wallis, Freiburg, Neuenburg, Bern, Zürich, Basel, Aargau, Zug...).'],
    '.pf-hero__actions .pf-button': ['Termin vereinbaren'],
    '.pf-hero__actions .pf-text-link': ['Unsere Leistungen'],
    '.pf-trust__quote': ['In der Finanzwelt wie im Schach gibt es keinen Zufall. Nur Strategie gewinnt.'],
    '.pf-expertise .pf-section-heading h2': ['Unsere Dienstleistungen'],
    '.pf-expertise .pf-expertise-card h3': ['Lohnbuchhaltung', 'Buchhaltung', 'Steuern', 'Wirtschaftsrecht', 'Revision und Kostenrechnung', 'Rechnungsstellung & Administration'],
    '.pf-expertise .pf-expertise-card p': [
      'Wir berechnen die Löhne, erstellen die Abrechnungen für die Sozialversicherungen und stellen Lohnausweise aus.',
      'Wir verbuchen Ihre Geschäftsvorfälle und verfolgen Fälligkeiten und Zahlungen an Lieferanten. Wir prüfen Ihre Konten und schliessen sie ab.',
      'Wir erstellen Steuererklärungen für natürliche und juristische Personen sowie MWST-Abrechnungen. Wir bearbeiten Einsprachen und vertreten Sie gemäss Mandat gegenüber der Steuerverwaltung.',
      'Wir beraten Sie zu den rechtlichen Vorgaben für Löhne und Verträge. Wir begleiten Sie bei Steuerprüfungen, beim Kontakt mit Arbeitsbehörden und bei Baustellenkontrollen.',
      'Wir analysieren Ihre Finanzdaten und erklären, was Ihre Ergebnisse beeinflusst. Damit haben Sie eine Grundlage für die Unternehmensführung.',
      'Wir erstellen QR-Rechnungen mit Ihrem Logo und richten die vereinbarte Software zur Organisation Ihrer Rechnungsstellung ein.'
    ],
    '.pf-commitments h2': ['Unsere Zusagen für Ihre Sorgenfreiheit'],
    '.pf-commitments__collection-intro h3': ['Buchhaltung aus einer Hand: Schluss mit dem Sortieren Ihrer Unterlagen!'],
    '.pf-commitments__collection-intro p': [
      'Verbringen Sie keine Abende und Wochenenden mehr damit, Belege für die Treuhand zu sortieren. Legen Sie alles in einen Karton, Ordner oder Umschlag: Wir kümmern uns um den Rest.',
      'Ein exklusiver Service für unsere Kunden: Sie sparen wertvolle Zeit und vermeiden Verzögerungen in der Buchhaltung.'
    ],
    '.pf-commitments__collection-steps > h3': ['Wie funktioniert es?'],
    '.pf-commitments__collection-steps h4': ['Sichere Abholung zu Ihrem Wunschtermin', 'Aufbereitung, Digitalisierung und Archivierung in der Schweiz ab CHF 15.– pro Monat', 'Buchhalterische Weiterbearbeitung'],
    '.pf-commitments__collection-steps > ol > li > p': [
      'Kontaktieren Sie uns, um einen passenden Abholtermin zu vereinbaren. Wir holen Kartons, Ordner oder Umschläge gegen Unterschrift ab.',
      'Wir entfernen Heftklammern, digitalisieren und ordnen alle Ihre Unterlagen ab CHF 15.– pro Monat (Abrechnung nach tatsächlichem Aufwand zu CHF 45.– pro Stunde).',
      'Sobald Ihre Unterlagen vorbereitet sind, übernimmt unser Buchhaltungsteam die Bearbeitung Ihres Dossiers so rasch wie möglich.'
    ],
    '.pf-commitments__collection-assurances p': [
      '<strong>Deutschschweiz und die ganze Schweiz:</strong> 100 % digitale Betreuung (FR / DE) mit unseren sicheren Tools (Winbiz, Crésus, SwissSalary, Microsoft Dynamics 365 Business Central und weiteren).',
      '<strong>Sicherheit und Vertraulichkeit:</strong> Physische und digitale Speicherung ausschliesslich in der Schweiz.'
    ],
    '.pf-hero__team-title': ['Ein erfahrenes, multidisziplinäres Team'],
    '.pf-hero__team-copy': ['Buchhalter, Lohnspezialisten und Steuerexperten arbeiten unter einem Dach Hand in Hand. Sie profitieren von einer festen Ansprechperson und einem ganzen Spezialistenteam im Hintergrund, das die Kontinuität und Genauigkeit Ihres Dossiers jederzeit sicherstellt.'],
    '.pf-commitments__list h3': [
      'Umfassende Beratung und Unterstützung bei Kontrollen (MWST, Steuern, AHV, Arbeit und GAV)',
      'Nähe und persönliche Betreuung',
      'Maximale Reaktionsfähigkeit, garantierte Fristen.',
      'Exklusivservice für Kunden — Abholung, Scannen und Ordnen (CHF 45.– pro Stunde statt CHF 90.–)',
      'Steuerung, Finanzanalyse und Kostenoptimierung',
      'Kantonsübergreifende Betreuung in der ganzen Schweiz'
    ],
    '.pf-commitments__list p': [
      'Sie stehen den Behörden nie allein gegenüber. Wir kennen die Schweizer Rechtsvorschriften und Gesamtarbeitsverträge (GAV) und unterstützen Sie aktiv vor, während und nach jeder Kontrolle.',
      'Wir setzen auf Zuhören, gute Erreichbarkeit und klare Erklärungen ohne unnötigen Fachjargon, um mit jeder Geschäftsleitung eine dauerhafte Vertrauensbeziehung aufzubauen.',
      'Ihre Jahresabschlüsse, MWST-Abrechnungen und Steuererklärungen liefern wir pünktlich, ohne dass Sie nachfragen müssen. Keine Verspätung, keine Busse.',
      'Sie müssen weder Abende noch Wochenenden für Ihre Unterlagen opfern oder wegen verspäteter Einreichung Bussen riskieren. Wir holen Ihre Ordner und Belege ab und stellen Ihnen eine zuständige Person für das Scannen und automatische Ordnen zum Vorzugspreis von CHF 45.– pro Stunde statt CHF 90.– zur Verfügung. Dieses Angebot gilt ausschliesslich für unsere Buchhaltungs-, Lohn- und Steuerkunden und sorgt für eine entspannte Betreuung ohne Erinnerungen und Verspätungen.',
      'Wir analysieren Ihre Kosten, ermitteln mögliche Einsparungen und richten eine Kostenrechnung ein, um Ihre Rentabilität und Liquidität zu verbessern.',
      'Ob Sie in der Nähe unserer Büros (Lausanne, Crissier, Genf) oder in der Deutschschweiz (Zürich, Basel, Bern, Aargau, Zug …) ansässig sind: Wir kennen die kantonalen Besonderheiten und betreuen Sie vor Ort oder aus der Ferne.'
    ],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['Unsere Tools'],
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
    '.pf-footer .row > div:nth-child(3) h2': ['Kontakt'],
    '.pf-footer__bottom > a[href="#accueil"]': ['Zurück nach oben ↑'],
    '.pf-contact-page__eyebrow': ['Wir sind für Sie da'],
    '.pf-contact-page__title': ['Sprechen wir über Ihre Situation'],
    '.pf-contact-page__lead': ['Schildern Sie unserem Team Ihr Anliegen. Im Erstgespräch klären wir, was Sie benötigen.'],
    '.pf-contact-form__heading h2': ['Senden Sie uns eine Nachricht'],
    '.pf-contact-form__heading p': ['Mit einem Stern gekennzeichnete Felder sind Pflichtfelder.'],
    '.pf-contact-form label[for]:not([for="contactCanton"])': ['Vor- und Nachname *', 'E-Mail-Adresse *', 'Telefon', 'Betreff Ihrer Anfrage *', 'Ihre Nachricht *'],
    '.pf-contact-form #contactService option': ['Bitte wählen Sie ein Thema', 'Lohnbuchhaltung', 'Buchhaltung', 'Steuern', 'Wirtschaftsrecht', 'Revision und Kostenrechnung', 'Rechnungsstellung und Administration', 'Sonstige Anfrage', 'AHV-Anmeldung für Selbstständige', 'Mehrwertsteuer im EU-Onlinehandel', 'Audit zur Kundengewinnung – Nexus Marketing Digital', 'Aufgabenautomatisierung – Nexus Marketing Digital'],
    '.pf-contact-form__consent span': ['Ich bin damit einverstanden, dass die angegebenen Informationen zur Bearbeitung meiner Anfrage verwendet werden. *'],
    '.pf-contact-form button[type="submit"]': ['Nachricht vorbereiten'],
    '.pf-contact-form__note': ['Ihr E-Mail-Programm wird mit Ihrer vorbereiteten Anfrage geöffnet.'],
    '.pf-contact-details .pf-eyebrow': ['Kontakt'],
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
    '.pf-nav-link': ['Benvenuti', 'Costituzione e modifiche', 'Salario', 'Contabilità', 'Dichiarazione dei redditi', 'Partenariato', 'Contatti', 'Area clienti'],
    '.pf-submenu a': ['Contabilità', 'Fiscalità', 'Revisione', 'Domiciliazione', 'Gestione aziendale', 'Marketing', 'Blog'],
    '.pf-footer__nav-parent > a': ['Benvenuti', 'Costituzione e modifiche', 'Le nostre offerte', 'Chi siamo', 'Marketing', 'Contatti', 'Area clienti', 'Blog', 'Vendere in Europa'],
    '.pf-footer__sublinks a': ['Contabilità', 'Fiscalità', 'Dichiarazione dei redditi', 'Salari', 'Revisione', 'Domiciliazione', 'Gestione aziendale'],
    '.pf-hero__lead': ['<strong>Dal 2017,</strong> i nostri specialisti accompagnano lavoratori indipendenti e PMI a Losanna, Crissier, Ginevra e in tutta la Svizzera (Vaud, Ginevra, Vallese, Friburgo, Neuchâtel, Berna, Zurigo, Basilea, Argovia, Zugo...).'],
    '.pf-hero__actions .pf-button': ['Fissa un appuntamento'],
    '.pf-hero__actions .pf-text-link': ['I nostri servizi'],
    '.pf-trust__quote': ['In finanza, come negli scacchi, la fortuna non esiste. Vince solo la strategia.'],
    '.pf-expertise .pf-section-heading h2': ['I nostri servizi'],
    '.pf-expertise .pf-expertise-card h3': ['Paghe', 'Contabilità', 'Fiscalità', 'Diritto commerciale', 'Revisione e contabilità analitica', 'Fatturazione e amministrazione'],
    '.pf-expertise .pf-expertise-card p': [
      'Calcoliamo i salari, prepariamo i conteggi per le assicurazioni sociali e rilasciamo i certificati di salario.',
      'Registriamo le operazioni e seguiamo le scadenze e i pagamenti ai fornitori. Verifichiamo e chiudiamo i conti.',
      'Prepariamo le dichiarazioni delle persone fisiche e giuridiche e i rendiconti IVA. Gestiamo i reclami e vi rappresentiamo presso l’amministrazione fiscale secondo il mandato.',
      'Vi consigliamo sulle norme relative a salari e contratti. Vi assistiamo durante i controlli fiscali, le pratiche con i servizi per l’impiego e le ispezioni di cantiere.',
      'Analizziamo i vostri dati finanziari e vi spieghiamo cosa incide sui risultati. Avete riferimenti per dirigere la vostra impresa.',
      'Prepariamo le fatture QR con il vostro logo e configuriamo i software concordati per organizzare la fatturazione.'
    ],
    '.pf-commitments h2': ['I nostri impegni per la vostra tranquillità'],
    '.pf-commitments__collection-intro h3': ['Contabilità chiavi in mano: basta ordinare le vostre carte!'],
    '.pf-commitments__collection-intro p': [
      'Non perdete più le serate o i fine settimana a sistemare i giustificativi prima di inviarli alla fiduciaria. Mettete tutto in una scatola, un raccoglitore o una busta: al resto pensiamo noi.',
      'Un servizio esclusivo per i nostri clienti, per farvi risparmiare tempo prezioso ed evitare ritardi nella gestione contabile.'
    ],
    '.pf-commitments__collection-steps > h3': ['Come funziona?'],
    '.pf-commitments__collection-steps h4': ['Ritiro sicuro quando preferite', 'Preparazione, digitalizzazione e archiviazione in Svizzera da CHF 15.– al mese', 'Presa in carico contabile'],
    '.pf-commitments__collection-steps > ol > li > p': [
      'Contattateci per fissare il giorno e l’ora del ritiro che preferite. Ritiriamo scatole, raccoglitori o buste con firma per garantire la sicurezza.',
      'Rimuoviamo le graffette, digitalizziamo e classifichiamo tutti i vostri documenti da CHF 15.– al mese (fatturazione in base al tempo effettivo a CHF 45.– all’ora).',
      'Una volta preparati i documenti, il nostro servizio contabile prende subito in carico la pratica e la gestisce nel più breve tempo possibile.'
    ],
    '.pf-commitments__collection-assurances p': [
      '<strong>Svizzera tedesca e tutta la Svizzera:</strong> gestione 100 % digitale (FR / DE) tramite i nostri strumenti sicuri (Winbiz, Crésus, SwissSalary, Microsoft Dynamics 365 Business Central e altri).',
      '<strong>Sicurezza e riservatezza:</strong> archiviazione fisica e digitale esclusivamente in Svizzera.'
    ],
    '.pf-hero__team-title': ['Un team esperto e multidisciplinare'],
    '.pf-hero__team-copy': ['Contabili, responsabili paghe e fiscalisti lavorano fianco a fianco sotto lo stesso tetto. Avrete un referente dedicato affiancato da un team completo di specialisti, che garantisce continuità e precisione nella gestione della vostra pratica in ogni circostanza.'],
    '.pf-commitments__list h3': [
      'Consulenza e sostegno completo in caso di controlli (IVA, fiscalità, AVS, lavoro e CCL)',
      'Vicinanza e approccio umano',
      'Massima reattività, scadenze garantite.',
      'Servizio esclusivo per i clienti — Raccolta, scansione e archiviazione (CHF 45.–/ora invece di CHF 90.–)',
      'Gestione, analisi finanziaria e ottimizzazione dei costi',
      'Gestione senza frontiere tra i cantoni svizzeri'
    ],
    '.pf-commitments__list p': [
      'Non sarete mai soli di fronte alle amministrazioni. Conosciamo le norme legali svizzere e i contratti collettivi di lavoro (CCL) e vi assistiamo attivamente prima, durante e dopo ogni controllo.',
      'Privilegiamo l’ascolto, la disponibilità e spiegazioni chiare, senza gergo inutile, per costruire un rapporto di fiducia duraturo con ogni imprenditore.',
      'I vostri bilanci, rendiconti IVA e dichiarazioni vengono consegnati in tempo, senza che dobbiate sollecitarci. Zero ritardi, zero sanzioni.',
      'Non dovrete sacrificare le vostre serate o i fine settimana per preparare i dossier, né rischiare multe per ritardi. Raccogliamo raccoglitori e ricevute e mettiamo a disposizione una persona dedicata alla scansione e all’archiviazione automatica al prezzo preferenziale di CHF 45.–/ora invece di CHF 90.–. Il vantaggio è riservato ai clienti di contabilità, salari e fiscalità, per una gestione serena, senza solleciti né ritardi.',
      'Analizziamo i vostri costi, individuiamo possibili risparmi e impostiamo una contabilità analitica per migliorare redditività e liquidità.',
      'Che siate vicino ai nostri uffici (Losanna, Crissier, Ginevra) o nella Svizzera tedesca (Zurigo, Basilea, Berna, Argovia, Zugo…), conosciamo le specificità cantonali e vi seguiamo sul posto o a distanza.'
    ],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['I nostri strumenti'],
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
    '.pf-footer .row > div:nth-child(3) h2': ['Contatti'],
    '.pf-footer__bottom > a[href="#accueil"]': ['Torna all’inizio ↑'],
    '.pf-contact-page__eyebrow': ['A vostra disposizione'],
    '.pf-contact-page__title': ['Parliamo della vostra situazione'],
    '.pf-contact-page__lead': ['Esponete la vostra richiesta al nostro team. Valutiamo insieme le vostre esigenze durante un primo colloquio.'],
    '.pf-contact-form__heading h2': ['Inviateci un messaggio'],
    '.pf-contact-form__heading p': ['I campi contrassegnati da un asterisco sono obbligatori.'],
    '.pf-contact-form label[for]:not([for="contactCanton"])': ['Nome e cognome *', 'Indirizzo e-mail *', 'Telefono', 'Oggetto della richiesta *', 'Il vostro messaggio *'],
    '.pf-contact-form #contactService option': ['Scegliete un argomento', 'Paghe', 'Contabilità', 'Fiscalità', 'Diritto commerciale', 'Revisione e contabilità analitica', 'Fatturazione e amministrazione', 'Altra richiesta', 'Affiliazione AVS per indipendenti', 'IVA per il commercio elettronico nell’UE', 'Audit di acquisizione clienti – Nexus Marketing Digital', 'Automazione delle attività – Nexus Marketing Digital'],
    '.pf-contact-form__consent span': ['Accetto che le informazioni fornite siano utilizzate per gestire la mia richiesta. *'],
    '.pf-contact-form button[type="submit"]': ['Prepara il messaggio'],
    '.pf-contact-form__note': ['Si aprirà la vostra applicazione di posta con la richiesta pronta per l’invio.'],
    '.pf-contact-details .pf-eyebrow': ['Recapiti'],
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
    '.pf-nav-link': ['Bienvenida', 'Creación y modificaciones', 'Salario', 'Contabilidad', 'Declaración de impuestos', 'Colaboración', 'Contacto', 'Portal de clientes'],
    '.pf-submenu a': ['Contabilidad', 'Fiscalidad', 'Auditoría', 'Domiciliación', 'Gestión empresarial', 'Marketing', 'Blog'],
    '.pf-footer__nav-parent > a': ['Bienvenida', 'Creación y modificaciones', 'Nuestros servicios', 'Sobre nosotros', 'Marketing', 'Contacto', 'Portal de clientes', 'Blog', 'Vender en Europa'],
    '.pf-footer__sublinks a': ['Contabilidad', 'Fiscalidad', 'Declaración de impuestos', 'Nóminas', 'Auditoría', 'Domiciliación', 'Gestión empresarial'],
    '.pf-hero__lead': ['<strong>Desde 2017,</strong> nuestros especialistas acompañan a autónomos y pymes en Lausana, Crissier, Ginebra y en toda Suiza (Vaud, Ginebra, Valais, Friburgo, Neuchâtel, Berna, Zúrich, Basilea, Argovia, Zug...).'],
    '.pf-hero__actions .pf-button': ['Pide cita'],
    '.pf-hero__actions .pf-text-link': ['Nuestros servicios'],
    '.pf-trust__quote': ['En las finanzas, como en el ajedrez, no existe la suerte. Solo gana la estrategia.'],
    '.pf-expertise .pf-section-heading h2': ['Nuestros servicios'],
    '.pf-expertise .pf-expertise-card h3': ['Nóminas', 'Contabilidad', 'Fiscalidad', 'Derecho mercantil', 'Auditoría y contabilidad analítica', 'Facturación y administración'],
    '.pf-expertise .pf-expertise-card p': [
      'Calculamos los salarios, preparamos las liquidaciones para los seguros sociales y emitimos los certificados de salario.',
      'Registramos sus operaciones y hacemos seguimiento de los vencimientos y pagos a proveedores. Revisamos y cerramos sus cuentas.',
      'Preparamos las declaraciones de particulares y sociedades y las liquidaciones de IVA. Tramitamos reclamaciones y le representamos ante la administración tributaria conforme al mandato.',
      'Le asesoramos sobre las normas aplicables a salarios y contratos. Le acompañamos en inspecciones fiscales, gestiones ante los servicios de empleo y controles de obra.',
      'Analizamos sus datos financieros y le explicamos qué influye en sus resultados. Así dispone de referencias para dirigir su empresa.',
      'Preparamos facturas QR con su logotipo y configuramos el software acordado para organizar su facturación.'
    ],
    '.pf-commitments h2': ['Nuestros compromisos para su tranquilidad'],
    '.pf-commitments__collection-intro h3': ['Contabilidad integral: ¡deje de ordenar sus papeles!'],
    '.pf-commitments__collection-intro p': [
      'No pierda sus tardes ni fines de semana ordenando justificantes antes de enviarlos a la fiduciaria. Póngalo todo en una caja, una carpeta o un sobre: nosotros nos ocupamos del resto.',
      'Un servicio exclusivo para nuestros clientes que le ahorra tiempo y ayuda a evitar retrasos en la contabilidad.'
    ],
    '.pf-commitments__collection-steps > h3': ['¿Cómo funciona?'],
    '.pf-commitments__collection-steps h4': ['Recogida segura cuando le convenga', 'Preparación, digitalización y archivo en Suiza desde CHF 15.– al mes', 'Tramitación contable'],
    '.pf-commitments__collection-steps > ol > li > p': [
      'Contáctenos para acordar el día y la hora de recogida que le convengan. Recogemos cajas, carpetas o sobres con firma para mayor seguridad.',
      'Quitamos las grapas, digitalizamos y clasificamos todos sus documentos desde CHF 15.– al mes (facturación según el tiempo real a CHF 45.– por hora).',
      'Una vez preparados los documentos, nuestro equipo de contabilidad se hace cargo de su expediente para tramitarlo lo antes posible.'
    ],
    '.pf-commitments__collection-assurances p': [
      '<strong>Suiza alemana y toda Suiza:</strong> gestión 100 % digital (FR / DE) con nuestras herramientas seguras (Winbiz, Crésus, SwissSalary, Microsoft Dynamics 365 Business Central, entre otras).',
      '<strong>Seguridad y confidencialidad:</strong> almacenamiento físico y digital únicamente en Suiza.'
    ],
    '.pf-hero__team-title': ['Un equipo experimentado y multidisciplinar'],
    '.pf-hero__team-copy': ['Contables, gestores de nóminas y fiscalistas trabajan en equipo bajo un mismo techo. Tendrá una persona de contacto dedicada, respaldada por un equipo completo de especialistas que garantiza la continuidad y precisión de su expediente en cualquier circunstancia.'],
    '.pf-commitments__list h3': [
      'Asesoramiento y apoyo total durante las inspecciones (IVA, fiscalidad, AVS, trabajo y convenios colectivos)',
      'Cercanía y trato humano',
      'Máxima rapidez de respuesta, plazos garantizados.',
      'Servicio exclusivo para clientes — Recogida, escaneo y clasificación (CHF 45.– por hora en lugar de CHF 90.–)',
      'Gestión, análisis financiero y optimización de costes',
      'Gestión sin fronteras entre los cantones suizos'
    ],
    '.pf-commitments__list p': [
      'Nunca estará solo frente a las administraciones. Conocemos la normativa suiza y los convenios colectivos de trabajo, y le asistimos activamente antes, durante y después de cada inspección.',
      'Priorizamos la escucha, la disponibilidad y las explicaciones claras, sin jerga innecesaria, para construir una relación de confianza duradera con cada empresario.',
      'Sus cierres contables, liquidaciones de IVA y declaraciones se entregan a tiempo, sin que tenga que reclamarlos. Cero retrasos, cero sanciones.',
      'Ya no tendrá que sacrificar sus tardes o fines de semana para preparar los expedientes ni arriesgarse a multas por retrasos. Recogemos sus archivadores y recibos y ponemos a su disposición una persona dedicada al escaneo y la clasificación automática por una tarifa preferente de CHF 45.– por hora en lugar de CHF 90.–. Esta ventaja está reservada a nuestros clientes de contabilidad, nóminas y fiscalidad para ofrecerles una gestión tranquila, sin recordatorios ni retrasos.',
      'Analizamos sus gastos, identificamos posibles ahorros e implantamos una contabilidad analítica para mejorar su rentabilidad y tesorería.',
      'Tanto si está cerca de nuestras oficinas (Lausana, Crissier, Ginebra) como en la Suiza germanófona (Zúrich, Basilea, Berna, Argovia, Zug…), conocemos las particularidades cantonales y le atendemos de forma fluida, presencial o a distancia.'
    ],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['Nuestras herramientas'],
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
    '.pf-footer .row > div:nth-child(3) h2': ['Contacto'],
    '.pf-footer__bottom > a[href="#accueil"]': ['Volver arriba ↑'],
    '.pf-contact-page__eyebrow': ['A su disposición'],
    '.pf-contact-page__title': ['Hablemos de su situación'],
    '.pf-contact-page__lead': ['Cuéntenos qué necesita. Nuestro equipo revisa su solicitud con usted en una primera reunión.'],
    '.pf-contact-form__heading h2': ['Envíenos un mensaje'],
    '.pf-contact-form__heading p': ['Los campos marcados con un asterisco son obligatorios.'],
    '.pf-contact-form label[for]:not([for="contactCanton"])': ['Nombre y apellidos *', 'Correo electrónico *', 'Teléfono', 'Asunto de su consulta *', 'Su mensaje *'],
    '.pf-contact-form #contactService option': ['Elija un asunto', 'Nóminas', 'Contabilidad', 'Fiscalidad', 'Derecho mercantil', 'Auditoría y contabilidad analítica', 'Facturación y administración', 'Otra consulta', 'Afiliación al AVS de trabajadores autónomos', 'IVA del comercio electrónico en la UE', 'Auditoría de captación – Nexus Marketing Digital', 'Automatización de tareas – Nexus Marketing Digital'],
    '.pf-contact-form__consent span': ['Acepto que la información facilitada se utilice para gestionar mi consulta. *'],
    '.pf-contact-form button[type="submit"]': ['Preparar mi mensaje'],
    '.pf-contact-form__note': ['Se abrirá su aplicación de correo con la consulta lista para enviar.'],
    '.pf-contact-details .pf-eyebrow': ['Datos de contacto'],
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
    '.pf-nav-link': ['Bem-vindo', 'Criação e alterações', 'Salário', 'Contabilidade', 'Declaração de impostos', 'Parceria', 'Contacto', 'Área de cliente'],
    '.pf-submenu a': ['Contabilidade', 'Fiscalidade', 'Auditoria', 'Domiciliação', 'Gestão empresarial', 'Marketing', 'Blogue'],
    '.pf-footer__nav-parent > a': ['Bem-vindo', 'Criação e alterações', 'As nossas ofertas', 'Sobre nós', 'Marketing', 'Contacto', 'Área de cliente', 'Blogue', 'Vender na Europa'],
    '.pf-footer__sublinks a': ['Contabilidade', 'Fiscalidade', 'Declaração de impostos', 'Salários', 'Auditoria', 'Domiciliação', 'Gestão empresarial'],
    '.pf-hero__lead': ['<strong>Desde 2017,</strong> os nossos especialistas acompanham trabalhadores independentes e PME em Lausanne, Crissier, Genebra e em toda a Suíça (Vaud, Genebra, Valais, Friburgo, Neuchâtel, Berna, Zurique, Basileia, Argóvia, Zoug...).'],
    '.pf-hero__actions .pf-button': ['Marcar reunião'],
    '.pf-hero__actions .pf-text-link': ['Os nossos serviços'],
    '.pf-trust__quote': ['Em finanças, como no xadrez, o acaso não existe. Só a estratégia vence.'],
    '.pf-expertise .pf-section-heading h2': ['Os nossos serviços'],
    '.pf-expertise .pf-expertise-card h3': ['Salários', 'Contabilidade', 'Fiscalidade', 'Direito empresarial', 'Auditoria e contabilidade analítica', 'Faturação e administração'],
    '.pf-expertise .pf-expertise-card p': [
      'Calculamos os salários, preparamos os mapas para os seguros sociais e emitimos os certificados de salário.',
      'Registamos as operações e acompanhamos os prazos e pagamentos a fornecedores. Verificamos e encerramos as contas.',
      'Preparamos as declarações de particulares e empresas e as declarações de IVA. Tratamos das reclamações e representamo-lo junto da administração fiscal nos termos do mandato.',
      'Aconselhamos sobre as normas legais aplicáveis aos salários e contratos. Acompanhamos inspeções fiscais, contactos com os serviços de emprego e inspeções em obras.',
      'Analisamos os dados financeiros e explicamos o que afeta os resultados. Fica com referências para gerir a sua empresa.',
      'Preparamos faturas QR com o seu logótipo e configuramos o software acordado para organizar a faturação.'
    ],
    '.pf-commitments h2': ['Os nossos compromissos para a sua tranquilidade'],
    '.pf-commitments__collection-intro h3': ['Contabilidade chave na mão: deixe de separar os seus papéis!'],
    '.pf-commitments__collection-intro p': [
      'Deixe de passar as noites ou os fins de semana a organizar os comprovativos antes de os enviar à fiduciária. Coloque tudo numa caixa, pasta ou envelope: tratamos do resto.',
      'Um serviço exclusivo para os nossos clientes, que poupa tempo e ajuda a evitar atrasos na contabilidade.'
    ],
    '.pf-commitments__collection-steps > h3': ['Como funciona?'],
    '.pf-commitments__collection-steps h4': ['Recolha segura na data que lhe convier', 'Preparação, digitalização e arquivo na Suíça desde CHF 15.– por mês', 'Tratamento contabilístico'],
    '.pf-commitments__collection-steps > ol > li > p': [
      'Contacte-nos para combinar o dia e a hora de recolha que lhe convierem. Recolhemos caixas, pastas ou envelopes mediante assinatura, para maior segurança.',
      'Retiramos os agrafos, digitalizamos e organizamos todos os seus documentos desde CHF 15.– por mês (faturação pelo tempo efetivo a CHF 45.– por hora).',
      'Depois de preparados os documentos, a nossa equipa de contabilidade assume de imediato o processo para o tratar com a maior brevidade.'
    ],
    '.pf-commitments__collection-assurances p': [
      '<strong>Suíça alemã e toda a Suíça:</strong> gestão 100 % digital (FR / DE) através das nossas ferramentas seguras (Winbiz, Crésus, SwissSalary, Microsoft Dynamics 365 Business Central, entre outras).',
      '<strong>Segurança e confidencialidade:</strong> armazenamento físico e digital exclusivamente na Suíça.'
    ],
    '.pf-hero__team-title': ['Uma equipa experiente e multidisciplinar'],
    '.pf-hero__team-copy': ['Contabilistas, gestores de salários e especialistas fiscais trabalham em conjunto sob o mesmo teto. Beneficia de um interlocutor dedicado, apoiado por uma equipa completa de especialistas que assegura a continuidade e a precisão do seu processo em qualquer circunstância.'],
    '.pf-commitments__list h3': [
      'Aconselhamento e apoio total em caso de inspeção (IVA, fiscalidade, AVS, trabalho e CCT)',
      'Proximidade e abordagem humana',
      'Máxima rapidez de resposta, prazos garantidos.',
      'Serviço exclusivo para clientes — Recolha, digitalização e organização (CHF 45.– por hora em vez de CHF 90.–)',
      'Gestão, análise financeira e otimização de custos',
      'Gestão sem fronteiras entre os cantões suíços'
    ],
    '.pf-commitments__list p': [
      'Nunca está sozinho perante as administrações. Conhecemos as normas legais suíças e as convenções coletivas de trabalho (CCT), e assistimos ativamente antes, durante e depois de cada inspeção.',
      'Privilegiamos a escuta, a disponibilidade e as explicações claras, sem jargão desnecessário, para construir uma relação de confiança duradoura com cada empresário.',
      'Os seus encerramentos de contas, declarações de IVA e declarações fiscais são entregues a tempo, sem necessidade de nos cobrar. Zero atrasos, zero penalizações.',
      'Não precisa de sacrificar as noites ou os fins de semana para preparar os seus processos, nem de arriscar multas por atraso. Recolhemos as suas pastas e recibos e disponibilizamos uma pessoa dedicada à digitalização e organização automática à tarifa preferencial de CHF 45.– por hora em vez de CHF 90.–. A vantagem é exclusiva para clientes de contabilidade, salários e fiscalidade, para uma gestão tranquila, sem lembretes nem atrasos.',
      'Analisamos os seus custos, identificamos poupanças possíveis e implementamos contabilidade analítica para melhorar a rentabilidade e a tesouraria.',
      'Quer esteja perto dos nossos escritórios (Lausanne, Crissier, Genebra) ou na Suíça germanófona (Zurique, Basileia, Berna, Argóvia, Zoug…), conhecemos as especificidades cantonais e asseguramos um acompanhamento fluido, presencial ou à distância.'
    ],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['As nossas ferramentas'],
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
    '.pf-footer .row > div:nth-child(3) h2': ['Contacto'],
    '.pf-footer__bottom > a[href="#accueil"]': ['Voltar ao início ↑'],
    '.pf-contact-page__eyebrow': ['Ao seu dispor'],
    '.pf-contact-page__title': ['Vamos conversar sobre a sua situação'],
    '.pf-contact-page__lead': ['Apresente o seu pedido à nossa equipa. Na primeira reunião, analisamos consigo as suas necessidades.'],
    '.pf-contact-form__heading h2': ['Envie-nos uma mensagem'],
    '.pf-contact-form__heading p': ['Os campos assinalados com um asterisco são obrigatórios.'],
    '.pf-contact-form label[for]:not([for="contactCanton"])': ['Nome completo *', 'Endereço de e-mail *', 'Telefone', 'Assunto do pedido *', 'A sua mensagem *'],
    '.pf-contact-form #contactService option': ['Escolha um assunto', 'Salários', 'Contabilidade', 'Fiscalidade', 'Direito empresarial', 'Auditoria e contabilidade analítica', 'Faturação e administração', 'Outro pedido', 'Inscrição de trabalhadores independentes no AVS', 'IVA do comércio eletrónico na UE', 'Auditoria de aquisição – Nexus Marketing Digital', 'Automatização de tarefas – Nexus Marketing Digital'],
    '.pf-contact-form__consent span': ['Aceito que as informações fornecidas sejam utilizadas para tratar o meu pedido. *'],
    '.pf-contact-form button[type="submit"]': ['Preparar mensagem'],
    '.pf-contact-form__note': ['A sua aplicação de e-mail será aberta com o pedido pronto para enviar.'],
    '.pf-contact-details .pf-eyebrow': ['Contactos'],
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
    '.pf-nav-link': ['Главная', 'Создание и изменения компании', 'Зарплата', 'Бухгалтерия', 'Налоговая декларация', 'Партнёрство', 'Контакты', 'Личный кабинет'],
    '.pf-submenu a': ['Бухгалтерия', 'Налогообложение', 'Аудит', 'Юридический адрес', 'Управление бизнесом', 'Маркетинг', 'Блог'],
    '.pf-footer__nav-parent > a': ['Главная', 'Создание и изменения компании', 'Наши услуги', 'О нас', 'Маркетинг', 'Контакты', 'Личный кабинет', 'Блог', 'Продажи в Европе'],
    '.pf-footer__sublinks a': ['Бухгалтерия', 'Налогообложение', 'Налоговая декларация', 'Зарплата', 'Аудит', 'Юридический адрес', 'Управление бизнесом'],
    '.pf-hero__lead': ['<strong>С 2017 года</strong> наши специалисты сопровождают независимых предпринимателей и малые и средние предприятия в Лозанне, Криссье, Женеве и по всей Швейцарии (Во, Женева, Вале, Фрибур, Невшатель, Берн, Цюрих, Базель, Аргау, Цуг...).'],
    '.pf-hero__actions .pf-button': ['Записаться на встречу'],
    '.pf-hero__actions .pf-text-link': ['Наши услуги'],
    '.pf-trust__quote': ['В финансах, как и в шахматах, случайности не существует. Побеждает только стратегия.'],
    '.pf-expertise .pf-section-heading h2': ['Наши услуги'],
    '.pf-expertise .pf-expertise-card h3': ['Зарплата', 'Бухгалтерия', 'Налоги', 'Коммерческое право', 'Аудит и управленческий учёт', 'Счета и администрирование'],
    '.pf-expertise .pf-expertise-card p': [
      'Мы рассчитываем зарплату, готовим расчёты для органов социального страхования и выдаём справки о заработке.',
      'Мы отражаем операции в учёте и следим за сроками и платежами поставщикам. Проверяем счета и закрываем отчётный период.',
      'Мы готовим декларации физических и юридических лиц и отчётность по НДС. Рассматриваем возражения и представляем ваши интересы в налоговых органах согласно поручению.',
      'Мы консультируем по правовым требованиям к оплате труда и договорам. Сопровождаем вас при налоговых проверках, обращениях в службы занятости и проверках на стройплощадках.',
      'Мы анализируем финансовые данные и объясняем, что влияет на ваши результаты. Эти данные помогают управлять компанией.',
      'Мы оформляем счета с QR-кодом и вашим логотипом и настраиваем согласованные программы для выставления счетов.'
    ],
    '.pf-commitments h2': ['Наши обязательства для вашего спокойствия'],
    '.pf-commitments__collection-intro h3': ['Бухгалтерия под ключ: больше не сортируйте бумаги!'],
    '.pf-commitments__collection-intro p': [
      'Больше не тратьте вечера и выходные на сортировку документов перед отправкой в фидуциарную компанию. Сложите всё в коробку, папку или конверт — остальное сделаем мы.',
      'Эксклюзивная услуга для наших клиентов: она экономит время и помогает избежать задержек в бухгалтерском учёте.'
    ],
    '.pf-commitments__collection-steps > h3': ['Как это работает?'],
    '.pf-commitments__collection-steps h4': ['Безопасный сбор в удобное для вас время', 'Подготовка, оцифровка и архивирование в Швейцарии от CHF 15.– в месяц', 'Передача в бухгалтерскую обработку'],
    '.pf-commitments__collection-steps > ol > li > p': [
      'Свяжитесь с нами, чтобы выбрать удобные день и время. Мы заберём коробки, папки или конверты под подпись для большей безопасности.',
      'Мы удаляем скрепки, оцифровываем и сортируем все документы от CHF 15.– в месяц (оплата по фактическому времени — CHF 45.– в час).',
      'После подготовки документов наша бухгалтерская служба сразу приступит к обработке вашего дела в кратчайшие сроки.'
    ],
    '.pf-commitments__collection-assurances p': [
      '<strong>Немецкоязычная часть и вся Швейцария:</strong> полностью цифровое ведение (FR / DE) через защищённые инструменты (Winbiz, Crésus, SwissSalary, Microsoft Dynamics 365 Business Central и другие).',
      '<strong>Безопасность и конфиденциальность:</strong> физическое и цифровое хранение только в Швейцарии.'
    ],
    '.pf-hero__team-title': ['Опытная многопрофильная команда'],
    '.pf-hero__team-copy': ['Бухгалтеры, специалисты по расчёту зарплаты и налоговые консультанты работают вместе в одном офисе. У вас будет персональный специалист и команда экспертов, которые обеспечивают непрерывность и точность ведения вашего дела в любой ситуации.'],
    '.pf-commitments__list h3': [
      'Полная консультационная поддержка при проверках (НДС, налоги, AVS, трудовые вопросы и коллективные договоры)',
      'Близость и человеческий подход',
      'Максимальная оперативность, гарантированные сроки.',
      'Эксклюзивный сервис для клиентов — сбор, сканирование и сортировка (CHF 45.– в час вместо CHF 90.–)',
      'Управление, финансовый анализ и оптимизация затрат',
      'Сопровождение во всех кантонах Швейцарии'
    ],
    '.pf-commitments__list p': [
      'Вы не останетесь один на один с государственными органами. Мы знаем швейцарские законодательные нормы и коллективные трудовые договоры и активно помогаем вам до, во время и после каждой проверки.',
      'Мы уделяем внимание общению, доступности и понятным объяснениям без лишнего жаргона, чтобы выстроить прочные доверительные отношения с каждым руководителем.',
      'Годовая отчётность, расчёты по НДС и декларации будут готовы в срок, без напоминаний с вашей стороны. Никаких задержек и штрафов.',
      'Вам больше не придётся жертвовать вечерами и выходными ради подготовки документов или рисковать штрафами за просрочку. Мы заберём папки и чеки и предоставим специалиста для сканирования и автоматической сортировки по специальной цене CHF 45.– в час вместо CHF 90.–. Услуга доступна только нашим клиентам по бухгалтерии, зарплате и налогам — для спокойного ведения дел без напоминаний и задержек.',
      'Мы анализируем расходы, находим возможности для экономии и внедряем аналитический учёт, чтобы повысить рентабельность и улучшить денежный поток.',
      'Независимо от того, находитесь ли вы рядом с нашими офисами (Лозанна, Криссье, Женева) или в немецкоязычной части Швейцарии (Цюрих, Базель, Берн, Аргау, Цуг…), мы учитываем особенности кантонов и обеспечиваем сопровождение на месте или дистанционно.'
    ],
    '.pf-tools .pf-section-heading .pf-eyebrow': ['Наши инструменты'],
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
    '.pf-footer .row > div:nth-child(3) h2': ['Контакты'],
    '.pf-footer__bottom > a[href="#accueil"]': ['Наверх ↑'],
    '.pf-contact-page__eyebrow': ['Мы готовы помочь'],
    '.pf-contact-page__title': ['Обсудим вашу ситуацию'],
    '.pf-contact-page__lead': ['Передайте свой запрос нашей команде. На первой встрече мы обсудим ваши потребности.'],
    '.pf-contact-form__heading h2': ['Напишите нам'],
    '.pf-contact-form__heading p': ['Поля со звёздочкой обязательны для заполнения.'],
    '.pf-contact-form label[for]:not([for="contactCanton"])': ['Имя и фамилия *', 'Электронная почта *', 'Телефон', 'Тема обращения *', 'Ваше сообщение *'],
    '.pf-contact-form #contactService option': ['Выберите тему', 'Зарплата', 'Бухгалтерия', 'Налоги', 'Коммерческое право', 'Аудит и управленческий учёт', 'Счета и администрирование', 'Другой вопрос', 'Регистрация самозанятых в системе AVS', 'НДС на электронную торговлю в ЕС', 'Аудит привлечения клиентов – Nexus Marketing Digital', 'Автоматизация задач – Nexus Marketing Digital'],
    '.pf-contact-form__consent span': ['Я согласен(-на), что предоставленная информация будет использована для обработки моего обращения. *'],
    '.pf-contact-form button[type="submit"]': ['Подготовить сообщение'],
    '.pf-contact-form__note': ['Откроется ваша почтовая программа с подготовленным сообщением.'],
    '.pf-contact-details .pf-eyebrow': ['Контактные данные'],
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
