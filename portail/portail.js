import locales from '../src/portail-locales.json';
import { createServiceTranslator } from '../src/service-language.js';

const languageSelect = document.querySelector('#portal-language');
const translator = createServiceTranslator(document.body, locales);
let language = 'fr';
const t = text => translator.translate(language, text);
const documentName = item => item.file ? item.name : t(item.name);

const caseSelect = document.querySelector('#case-select');
const yearSelect = document.querySelector('#year-select');
const rows = document.querySelector('#document-rows');
const table = document.querySelector('#table-area');
const empty = document.querySelector('#empty-documents');
const notice = document.querySelector('#document-notice');
const filterStatus = document.querySelector('#filter-status');
const viewButtons = [...document.querySelectorAll('[data-view]')];
const rowTemplate = document.querySelector('#document-template');
const timeline = document.querySelector('#timeline');
const stepTemplate = document.querySelector('#step-template');
const request = document.querySelector('#next-request');
const requestTitle = document.querySelector('#request-title');
const depositHelp = document.querySelector('#deposit-help');
const openUpload = document.querySelector('#open-upload');
const uploadDialog = document.querySelector('#upload-dialog');
const uploadForm = document.querySelector('#upload-form');
const fileInput = document.querySelector('#upload-files');
const selectedFiles = document.querySelector('#selected-files');
const uploadError = document.querySelector('#upload-error');
const detailDialog = document.querySelector('#document-dialog');
const localPilotEntry = document.querySelector('#local-pilot-entry');

if (localPilotEntry && ['127.0.0.1', 'localhost'].includes(window.location.hostname)) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 1200);
  fetch('http://127.0.0.1:4179/health', {
    mode: 'cors',
    cache: 'no-store',
    signal: controller.signal,
  }).then((response) => {
    if (response.ok) localPilotEntry.hidden = false;
  }).catch(() => {}).finally(() => window.clearTimeout(timeout));
}

const cases = new Map([
  ['prive', { title: 'Dossier fiscal', description: 'Déclaration d’impôt personnelle, canton de Vaud' }],
  ['entreprise', { title: 'Dossier entreprise', description: 'Comptabilité de l’entreprise de démonstration' }],
]);

const formatDate = value => new Intl.DateTimeFormat(language === 'fr' ? 'fr-CH' : language, {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
}).format(new Date(value + 'T00:00:00Z'));

function demo(id, dossier, view, name, date, origin, status, tone = 'success') {
  return { id, dossier, view, name, date, origin, status, tone, type: 'PDF' };
}

const documents = [
  ...[...rows.rows].map((row) => demo(
    row.dataset.id,
    'prive',
    'recus',
    row.querySelector('.file-name').textContent,
    row.querySelector('time').dateTime,
    row.querySelector('.file-meta').textContent.slice(5),
    row.querySelector('.status').textContent,
    row.querySelector('.status').dataset.tone,
  )),
  demo('mandat', 'prive', 'cabinet', 'Lettre de mission', '2026-11-26', 'Publié par le cabinet', 'Disponible'),
  demo('salaire-2025', 'prive', 'recus', 'Certificat de salaire', '2025-12-15', 'Ajouté en ligne', 'Validé'),
  { ...demo('declaration-2025', 'prive', 'cabinet', 'Déclaration d’impôt', '2026-03-18', 'Publié par le cabinet', 'Disponible'), year: '2025' },
  { ...demo('facture-2025', 'prive', 'cabinet', 'Facture du cabinet', '2026-03-18', 'Publié par le cabinet', 'Disponible'), year: '2025' },
  demo('fournisseur', 'entreprise', 'recus', 'Facture fournisseur', '2026-12-09', 'Reçu par e-mail', 'Validé'),
  demo('releve-societe', 'entreprise', 'recus', 'Relevé bancaire société', '2026-12-07', 'Ajouté en ligne', 'Validé'),
  { ...demo('bilan', 'entreprise', 'cabinet', 'Bilan annuel', '2026-04-14', 'Publié par le cabinet', 'Disponible'), year: '2025' },
];

const tracking = new Map([
  ['prive-2026', {
    date: '2026-12-09', stage: 1,
    steps: [
      ['Pièces reçues', 'Premiers documents enregistrés'],
      ['Pièce manquante', 'Une attestation est attendue'],
      ['Documents disponibles', 'Après validation du cabinet'],
    ],
    request: ['Attestation du 3ᵉ pilier', 'L’attestation annuelle de votre organisme de prévoyance.'],
  }],
  ['entreprise-2026', {
    date: '2026-12-09', stage: 1,
    steps: [
      ['Pièces reçues', 'Facture et relevé enregistrés'],
      ['En traitement', 'Le cabinet vérifie les pièces'],
      ['Documents disponibles', 'Après clôture du dossier'],
    ],
  }],
  ['prive-2025', { date: '2026-03-18', stage: 2, finished: true }],
  ['entreprise-2025', { date: '2026-04-14', stage: 2, finished: true }],
]);

const defaultSteps = [
  ['En attente de pièces', 'Le cabinet attend les premiers documents'],
  ['En traitement', 'Vérification des pièces'],
  ['Documents disponibles', 'Après validation du cabinet'],
];
const completeSteps = [
  ['Pièces reçues', 'Documents enregistrés'],
  ['Traité par le cabinet', 'Dossier finalisé'],
  ['Documents disponibles', 'Retrouvez les fichiers dans Documents du cabinet'],
];

const params = new URLSearchParams(location.search);
let dossier = cases.has(params.get('dossier')) ? params.get('dossier') : 'prive';
let year = [...yearSelect.options].some((option) => option.value === params.get('annee')) ? params.get('annee') : '2026';
let view = params.get('vue') === 'cabinet' ? 'cabinet' : 'recus';
let selectedDocument;
let nextLocalId = 0;

function renderRow(item) {
  const row = rowTemplate.content.firstElementChild.cloneNode(true);
  row.querySelector('.file-name').textContent = documentName(item);
  row.querySelector('.file-meta').textContent = item.type + ', ' + t(item.origin.charAt(0).toUpperCase() + item.origin.slice(1)).toLocaleLowerCase(language);
  const date = row.querySelector('time');
  date.dateTime = item.date;
  date.textContent = formatDate(item.date);
  const status = row.querySelector('.status');
  status.textContent = t(item.status);
  status.dataset.tone = item.tone;
  const button = row.querySelector('button');
  button.dataset.document = item.id;
  button.textContent = t('Voir');
  button.setAttribute('aria-label', t('Voir') + ' ' + documentName(item));
  return row;
}

function renderTracking() {
  const current = tracking.get(dossier + '-' + year);
  const steps = current?.steps ?? (current?.finished ? completeSteps : defaultSteps);
  const update = document.querySelector('#tracking-date');
  update.textContent = current ? t('Mis à jour le') + ' ' + formatDate(current.date) : t('Aucune mise à jour');
  timeline.replaceChildren(...steps.map(([title, detail], index) => {
    const step = stepTemplate.content.firstElementChild.cloneNode(true);
    const stage = current?.stage ?? 0;
    step.dataset.state = index < stage ? 'done' : index === stage ? 'current' : 'future';
    if (index === stage) step.setAttribute('aria-current', 'step');
    step.querySelector('strong').textContent = t(title);
    step.querySelector('.step-meta').textContent = t(detail);
    return step;
  }));
  const hasRequest = Boolean(current?.request);
  requestTitle.textContent = t(hasRequest ? 'Pièce attendue' : 'Dépôt de pièces');
  request.hidden = !hasRequest;
  depositHelp.hidden = hasRequest;
  if (hasRequest) {
    document.querySelector('#request-name').textContent = t(current.request[0]);
    document.querySelector('#request-description').textContent = t(current.request[1]);
  }
}

function updateScreen(announce = true) {
  const activeCase = cases.get(dossier);
  document.querySelector('#case-title').textContent = t(activeCase.title);
  document.querySelector('#case-description').textContent = t(activeCase.description);
  caseSelect.value = dossier;
  yearSelect.value = year;
  viewButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.view === view)));

  const visible = documents
    .filter((item) => item.dossier === dossier && item.view === view && (item.year ?? item.date.slice(0, 4)) === year)
    .sort((first, second) => second.date.localeCompare(first.date));
  rows.replaceChildren(...visible.map(renderRow));
  table.hidden = visible.length === 0;
  empty.hidden = visible.length > 0;
  document.querySelector('#empty-message').textContent = t(view === 'cabinet'
    ? 'Le cabinet n’a publié aucun document pour cette année.'
    : 'Utilisez « Ajouter des pièces » pour tester le dépôt pour cette année.');
  if (announce) {
    filterStatus.textContent = t('Documents affichés') + ' : ' + visible.length;
  }
  renderTracking();

  const url = new URL(location.href);
  for (const [key, value, initial] of [['dossier', dossier, 'prive'], ['annee', year, '2026'], ['vue', view, 'recus']]) {
    if (value === initial) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
  }
  history.replaceState(null, '', url);
}

caseSelect.addEventListener('change', () => {
  dossier = caseSelect.value;
  notice.textContent = '';
  updateScreen();
});
yearSelect.addEventListener('change', () => {
  year = yearSelect.value;
  notice.textContent = '';
  updateScreen();
});
viewButtons.forEach((button) => button.addEventListener('click', () => {
  view = button.dataset.view;
  notice.textContent = '';
  updateScreen();
}));

const fileTypes = new Map([
  ['pdf', 'PDF'], ['jpg', 'JPG'], ['jpeg', 'JPG'], ['png', 'PNG'], ['webp', 'WebP'],
]);
const getFileType = (file) => fileTypes.get(file.name.match(/\.([^.]+)$/)?.[1].toLowerCase());
const maxFileBytes = 10_000_000;

function clearFileError() {
  uploadError.textContent = '';
  fileInput.removeAttribute('aria-invalid');
}

function showFileError(message) {
  uploadError.textContent = t(message);
  fileInput.setAttribute('aria-invalid', 'true');
  fileInput.focus();
}

openUpload.addEventListener('click', () => {
  uploadForm.reset();
  selectedFiles.replaceChildren();
  selectedFiles.hidden = true;
  clearFileError();
  document.querySelector('#upload-context').textContent = t(cases.get(dossier).title) + ' · ' + t('Année') + ' ' + year;
  uploadDialog.showModal();
  fileInput.focus();
});

fileInput.addEventListener('change', () => {
  clearFileError();
  const items = [...fileInput.files].map((file) => {
    const item = document.createElement('li');
    item.textContent = file.name;
    return item;
  });
  selectedFiles.replaceChildren(...items);
  selectedFiles.hidden = items.length === 0;
});
uploadForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const files = [...fileInput.files];
  if (!files.length) {
    showFileError('Choisissez au moins un fichier.');
    return;
  }
  if (files.some((file) => !getFileType(file))) {
    showFileError('Sélectionnez uniquement des fichiers PDF, JPG, PNG ou WebP.');
    return;
  }
  if (files.some((file) => file.size === 0 || file.size > maxFileBytes)) {
    showFileError('Chaque fichier doit avoir un contenu et peser au maximum 10 Mo.');
    return;
  }

  const date = new Date().toISOString().slice(0, 10);
  documents.unshift(...files.map((file) => ({
    id: 'local-' + ++nextLocalId,
    dossier,
    view: 'recus',
    year,
    name: file.name,
    date,
    type: getFileType(file),
    origin: 'Aperçu dans cet onglet',
    status: 'Ajout local',
    tone: 'local',
    file,
  })));
  view = 'recus';
  updateScreen(false);
  uploadDialog.close();
  const count = t('Fichiers ajoutés dans cet onglet') + ' : ' + files.length;
  notice.textContent = count + '. ' + t('Aucun fichier n’a été envoyé au cabinet.');
});

rows.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-document]');
  if (!button) return;
  selectedDocument = documents.find((item) => item.id === button.dataset.document);
  if (!selectedDocument) return;

  document.querySelector('#document-title').textContent = documentName(selectedDocument);
  document.querySelector('#document-context').textContent = t(selectedDocument.file
    ? 'Fichier ajouté à cet onglet'
    : 'Exemple de document fictif');
  document.querySelector('#document-format').textContent = selectedDocument.type;
  document.querySelector('#document-date').textContent = formatDate(selectedDocument.date);
  document.querySelector('#document-status').textContent = t(selectedDocument.status);
  detailDialog.showModal();
});

function examplePdf(name) {
  const title = name.normalize('NFD').replace(/[^\x20-\x7E]/g, '').replace(/[\\()]/g, '\\$&');
  const stream = ['BT', '/F1 24 Tf', '50 750 Td', '(Fiduciaire Pfister) Tj',
    '/F1 14 Tf', '0 -42 Td', '(' + title + ') Tj',
    '0 -28 Td', '(Exemple fictif fourni avec la demonstration du portail.) Tj', 'ET'].join('\n');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream',
  ];
  let data = '%PDF-1.4\n';
  const offsets = objects.map((object, index) => {
    const offset = data.length;
    data += (index + 1) + ' 0 obj\n' + object + '\nendobj\n';
    return offset;
  });
  const xref = data.length;
  data += 'xref\n0 6\n0000000000 65535 f \n'
    + offsets.map((offset) => String(offset).padStart(10, '0') + ' 00000 n \n').join('')
    + 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
  return new Blob([data], { type: 'application/pdf' });
}

document.querySelector('#download-document').addEventListener('click', () => {
  if (!selectedDocument) return;
  const { file, name } = selectedDocument;
  const url = URL.createObjectURL(file ?? examplePdf(name));
  const link = document.createElement('a');
  link.href = url;
  link.download = file ? file.name : 'Exemple - ' + name + '.pdf';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

for (const dialog of [uploadDialog, detailDialog]) {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

for (const control of [caseSelect, yearSelect, openUpload, ...viewButtons]) {
  control.disabled = false;
}
function setLanguage(value) {
  language = [...languageSelect.options].some(option => option.value === value) ? value : 'fr';
  languageSelect.value = language;
  document.documentElement.lang = language === 'fr' ? 'fr-CH' : language;
  translator.apply(language);
  notice.textContent = '';
  filterStatus.textContent = '';
  updateScreen(false);
}

let preference;
try { preference = localStorage.getItem('pf-language'); } catch { /* Storage is optional. */ }
setLanguage(preference || navigator.language.split('-')[0]);
languageSelect.addEventListener('change', () => {
  setLanguage(languageSelect.value);
  try { localStorage.setItem('pf-language', language); } catch { /* Storage is optional. */ }
});
