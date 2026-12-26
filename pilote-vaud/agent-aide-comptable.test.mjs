import test from 'node:test';
import assert from 'node:assert/strict';
import { analyserPieceComptable } from './agent-comptabilite.mjs';

for (const [cas, details, statut, appelsAttendus] of [
  ['addition exacte', 'Total HT CHF 100.00\nTotal TVA CHF 8.10', 'concordant', 1],
  ['écart de un centime', 'Total HT CHF 100.01\nTVA CHF 8.10', 'a_verifier', 0],
  ['taxe manquante', 'Total HT CHF 100.00', 'a_verifier', 0],
  ['devises distinctes', 'HT CHF 100.00\nTVA EUR 8.10', 'a_verifier', 0],
  ['deux taxes', 'HT CHF 100.00\nTVA CHF 5.00\nTVA CHF 3.10', 'a_verifier', 0],
]) {
  test(cas, async () => {
    const extrait = 'Total TTC CHF 108.10';
    const rapport = { source: 'essai.pdf', ocr_statut: 'text-extracted', pages: [{ text: details }, { text: extrait }] };
    const choix = { type: 'facture', fournisseur: 'Atelier fictif', date: '2026-12-22', page: 2, extrait, montantTtc: '108.10', devise: 'CHF' };
    const env = { INFOMANIAK_MODEL: 'mistralai/Mistral-Small-4-119B-2603', INFOMANIAK_PRODUCT_ID: '1', INFOMANIAK_API_TOKEN: 'fictif' };
    let appels = 0;
    const resultat = await analyserPieceComptable(rapport, env, async () => {
      appels++;
      return Response.json({ choices: [{ finish_reason: 'stop', message: { content: JSON.stringify(choix) } }] });
    });
    assert.equal(resultat.controle.statut, statut);
    assert.equal(resultat.statut, appelsAttendus ? 'a_valider' : 'a_verifier');
    assert.equal(appels, appelsAttendus);
    assert.equal(resultat.controle.preuves[0].page, 1);
    if (cas === 'écart de un centime') assert.equal(resultat.controle.ecartCentimes, '-1');
  });
}
