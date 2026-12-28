// Cantons desservis, avec leur code officiel comme valeur stable du formulaire.
const codes = 'VD GE NE JU FR VS BE ZH BS BL AG SO LU ZG SZ UR OW NW GL SH AR AI SG GR TG'.split(' ');

const names = {
  fr: 'Vaud|Genève|Neuchâtel|Jura|Fribourg|Valais|Berne|Zurich|Bâle-Ville|Bâle-Campagne|Argovie|Soleure|Lucerne|Zoug|Schwytz|Uri|Obwald|Nidwald|Glaris|Schaffhouse|Appenzell Rhodes-Extérieures|Appenzell Rhodes-Intérieures|Saint-Gall|Grisons|Thurgovie',
  en: 'Vaud|Geneva|Neuchâtel|Jura|Fribourg|Valais|Bern|Zurich|Basel-Stadt|Basel-Landschaft|Aargau|Solothurn|Lucerne|Zug|Schwyz|Uri|Obwalden|Nidwalden|Glarus|Schaffhausen|Appenzell Ausserrhoden|Appenzell Innerrhoden|St. Gallen|Graubünden|Thurgau',
  de: 'Waadt|Genf|Neuenburg|Jura|Freiburg|Wallis|Bern|Zürich|Basel-Stadt|Basel-Landschaft|Aargau|Solothurn|Luzern|Zug|Schwyz|Uri|Obwalden|Nidwalden|Glarus|Schaffhausen|Appenzell Ausserrhoden|Appenzell Innerrhoden|St. Gallen|Graubünden|Thurgau',
  it: 'Vaud|Ginevra|Neuchâtel|Giura|Friburgo|Vallese|Berna|Zurigo|Basilea Città|Basilea Campagna|Argovia|Soletta|Lucerna|Zugo|Svitto|Uri|Obvaldo|Nidvaldo|Glarona|Sciaffusa|Appenzello Esterno|Appenzello Interno|San Gallo|Grigioni|Turgovia',
  es: 'Vaud|Ginebra|Neuchâtel|Jura|Friburgo|Valais|Berna|Zúrich|Basilea-Ciudad|Basilea-Campiña|Argovia|Soleura|Lucerna|Zug|Schwyz|Uri|Obwalden|Nidwalden|Glaris|Schaffhausen|Appenzell Rodas Exteriores|Appenzell Rodas Interiores|San Galo|Grisones|Turgovia',
  pt: 'Vaud|Genebra|Neuchâtel|Jura|Friburgo|Valais|Berna|Zurique|Basileia-Cidade|Basileia-Campo|Argóvia|Soleura|Lucerna|Zug|Schwyz|Uri|Obwalden|Nidwalden|Glaris|Schaffhausen|Appenzell Exterior|Appenzell Interior|São Galo|Grisões|Turgóvia',
  ru: 'Во|Женева|Невшатель|Юра|Фрибур|Вале|Берн|Цюрих|Базель-Штадт|Базель-Ланд|Аргау|Золотурн|Люцерн|Цуг|Швиц|Ури|Обвальден|Нидвальден|Гларус|Шаффхаузен|Аппенцелль-Ауссерроден|Аппенцелль-Иннерроден|Санкт-Галлен|Граубюнден|Тургау',
};

const prompts = {
  fr: ['Canton', 'Choisir un canton', 'À définir'],
  en: ['Canton', 'Select a canton', 'To be decided'],
  de: ['Kanton', 'Kanton wählen', 'Noch offen'],
  it: ['Cantone', 'Scegli un cantone', 'Da definire'],
  es: ['Cantón', 'Seleccione un cantón', 'Por definir'],
  pt: ['Cantão', 'Selecione um cantão', 'Por definir'],
  ru: ['Кантон', 'Выберите кантон', 'Пока не определён'],
};

export function setupCantonSelect() {
  const select = document.querySelector('select[name="canton"]');
  if (!select) return;
  const update = locale => {
    const language = locale.split('-')[0];
    const [label, prompt, undecided] = prompts[language] ?? prompts.fr;
    const labels = (names[language] ?? names.fr).split('|');
    const selected = select.value;
    const options = codes.map((code, index) => new Option(labels[index] + ' (' + code + ')', code));
    if (select.required) options.push(new Option(undecided, 'undecided'));
    select.replaceChildren(new Option(prompt, ''), ...options);
    select.value = selected;
    if (!select.required) select.labels[0].textContent = label;
  };
  update(document.documentElement.lang);
  document.addEventListener('pf:language-change', event => update(event.detail.language));
}
