import test from 'node:test';
import assert from 'node:assert/strict';
import { proposerRubrique } from './agent-classement.mjs';

const env = { INFOMANIAK_PRODUCT_ID: '12345', INFOMANIAK_MODEL: 'mistralai/Mistral-Small-4-119B-2603', INFOMANIAK_API_TOKEN: 'jeton-fictif' };
const rapport = { source: 'exemple.pdf', ocr_statut: 'text-extracted', pages: [{ text: 'Page de garde' }, { text: 'Questionnaire fiscal client' }] };
const rubrique = '00_Admin_Questionnaire_Fiscal_Client';
const extrait = rapport.pages[1].text;
const reponse = objet => Response.json({ choices: [{ finish_reason: 'stop', message: { content: JSON.stringify(objet) } }] });

test('appel Infomaniak et proposition traçable à la deuxième page', async () => {
  const sortie = await proposerRubrique(rapport, env, async (url, options) => {
    assert.equal(url, 'https://api.infomaniak.com/2/ai/12345/openai/v1/chat/completions');
    assert.equal(options.headers.Authorization, 'Bearer jeton-fictif');
    const corps = JSON.parse(options.body);
    assert.equal(corps.model, 'mistralai/Mistral-Small-4-119B-2603');
    assert.equal(corps.messages[1].content, 'Page de garde\n\nQuestionnaire fiscal client');
    assert.ok(corps.messages[0].content.includes(rubrique));
    return reponse({ rubrique, extrait });
  });
  assert.deepEqual(sortie, { source: rapport.source, statut: 'a_valider', rubrique, page: 2, extrait });
});

test('OCR incomplet traité avant toute configuration réseau', async () => {
  const sortie = await proposerRubrique({ ...rapport, pages: [{ text: '' }] }, {});
  assert.equal(sortie.statut, 'a_verifier');
});

const rib = '00_Admin_RIB_IBAN_Remboursement';
const releve = '06_Fortune_Releve_Fiscal_Compte_[Banque]_[Pays]';
const solde = 'Solde au 31.12.2026 et intérêts';
const remboursement = 'Coordonnées pour remboursement fiscal';
for (const [cas, texte, nom, preuve, statut] of [
  ['RIB justifié', remboursement, rib, remboursement, 'a_valider'],
  ['relevé justifié', solde, releve, solde, 'a_valider'],
  ['relevé proposé comme RIB', 'IBAN fictif. ' + solde, rib, 'IBAN fictif', 'a_verifier'],
  ['IBAN seul proposé comme relevé', 'IBAN fictif', releve, 'IBAN fictif', 'a_verifier'],
  ['deux usages sur deux pages', remboursement + '\n' + solde, rib, remboursement, 'a_verifier'],
]) {
  test(cas, async () => {
    const pages = texte.split('\n').map(text => ({ text }));
    const sortie = await proposerRubrique({ ...rapport, pages }, env, () => reponse({ rubrique: nom, extrait: preuve }));
    assert.equal(sortie.statut, statut);
    if (statut === 'a_verifier') assert.equal(sortie.codeMotif, 'ambigu');
  });
}
for (const motif of ['ambigu', 'plusieurs_pieces', 'hors_catalogue']) {
  test('motif de revue : ' + motif, async () => {
    const sortie = await proposerRubrique(rapport, env, () => reponse({ rubrique: null, motif }));
    assert.equal(sortie.statut, 'a_verifier');
    assert.equal(sortie.codeMotif, motif);
  });
}

for (const [cas, simuler] of [
  ['catégorie inconnue', () => reponse({ rubrique: '07_Inconnu', extrait })],
  ['extrait inventé', () => reponse({ rubrique, extrait: 'autre' })],
  ['abstention', () => reponse({ rubrique: null })],
  ['JSON invalide', () => new Response('xxx')],
  ['quota', () => new Response(null, { status: 429 })],
  ['connexion perdue', () => { throw new Error('réseau'); }],
]) {
  test(cas, async () => assert.equal((await proposerRubrique(rapport, env, simuler)).statut, 'a_verifier'));
}

test('JSON entouré de balises Markdown par le modèle', async () => {
  const content = ['```json', JSON.stringify({ rubrique, extrait }), '```'].join('\n');
  const sortie = await proposerRubrique(rapport, env, () => Response.json({
    choices: [{ finish_reason: 'stop', message: { content } }],
  }));
  assert.deepEqual(sortie, { source: rapport.source, statut: 'a_valider', rubrique, page: 2, extrait });
});
