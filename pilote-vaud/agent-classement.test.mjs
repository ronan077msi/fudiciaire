import test from 'node:test';
import assert from 'node:assert/strict';
import { proposerRubrique } from './agent-classement.mjs';

const env = { INFOMANIAK_PRODUCT_ID: '12345', INFOMANIAK_MODEL: 'modele-test', INFOMANIAK_API_TOKEN: 'jeton-fictif' };
const rapport = { source: 'exemple.pdf', ocr_statut: 'text-extracted', pages: [{ text: 'Page de garde' }, { text: 'Questionnaire fiscal client' }] };
const rubrique = '00_Admin_Questionnaire_Fiscal_Client';
const extrait = rapport.pages[1].text;
const reponse = objet => Response.json({ choices: [{ finish_reason: 'stop', message: { content: JSON.stringify(objet) } }] });

test('appel Infomaniak et proposition traçable à la deuxième page', async () => {
  const sortie = await proposerRubrique(rapport, env, async (url, options) => {
    assert.equal(url, 'https://api.infomaniak.com/2/ai/12345/openai/v1/chat/completions');
    assert.equal(options.headers.Authorization, 'Bearer jeton-fictif');
    const corps = JSON.parse(options.body);
    assert.equal(corps.model, 'modele-test');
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
