import assert from 'node:assert/strict';
import test from 'node:test';
import { analyserPieceComptable } from './agent-comptabilite.mjs';
import { proposerRubrique } from './agent-classement.mjs';

for (const [agent, analyser] of [['COMPTABILITE', analyserPieceComptable], ['CLASSEMENT', proposerRubrique]]) {
  test(agent + ' bloque un modèle hors liste avant le réseau', async () => {
    let appels = 0;
    const rapport = { source: 'test.pdf', ocr_statut: 'text-extracted', pages: [{ text: 'Total CHF 20.00' }] };
    await assert.rejects(analyser(rapport, { INFOMANIAK_PRODUCT_ID: '1', INFOMANIAK_API_TOKEN: 'fictif',
      INFOMANIAK_MODEL: 'modele-interdit' }, () => { appels++; }), /non autorisé/);
    assert.equal(appels, 0);
  });
  test(agent + ' utilise son jeton, son modèle et un seul appel plafonné', async () => {
    const rapport = { source: 'fictif.pdf', ocr_statut: 'text-extracted', pages: [{ text: 'Total CHF 20.00' }] };
    const env = {
      INFOMANIAK_PRODUCT_ID: '1', INFOMANIAK_API_TOKEN: 'commun-fictif', INFOMANIAK_MODEL: 'commun',
      ['INFOMANIAK_' + agent + '_API_TOKEN']: 'fictif-' + agent,
      ['INFOMANIAK_' + agent + '_MODEL']: (agent === 'CLASSEMENT' ? 'Qwen/Qwen3.5-397B-A17B-FP8' : 'mistralai/Mistral-Small-4-119B-2603'),
    };
    const appels = [];
    const resultat = await analyser(rapport, env, async (_url, options) => {
      appels.push(options);
      return new Response(null, { status: 429 });
    });
    assert.equal(resultat.statut, 'a_verifier');
    assert.equal(appels.length, 1);
    assert.equal(appels[0].headers.Authorization, 'Bearer fictif-' + agent);
    const corps = JSON.parse(appels[0].body);
    assert.equal(corps.model, (agent === 'CLASSEMENT' ? 'Qwen/Qwen3.5-397B-A17B-FP8' : 'mistralai/Mistral-Small-4-119B-2603'));
    assert.equal(corps.max_tokens, 512);
  });
}
