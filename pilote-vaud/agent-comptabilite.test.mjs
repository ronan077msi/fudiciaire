import test from 'node:test';
import assert from 'node:assert/strict';
import { analyserPieceComptable } from './agent-comptabilite.mjs';

const rapport = { source: 'test.pdf', ocr_statut: 'text-extracted', pages: [{ text: 'Atelier fictif. Total CHF 120.00' }] };
const env = { INFOMANIAK_PRODUCT_ID: '1', INFOMANIAK_MODEL: 'mistralai/Mistral-Small-4-119B-2603', INFOMANIAK_API_TOKEN: 'fictif' };
const exemple = { type: 'facture', fournisseur: 'Atelier fictif', date: '2026-12-21', devise: 'CHF', montantTtc: '120.00', page: 1, extrait: 'Total CHF 120.00' };
for (const [texte, statut] of [
  ['Facture\nFournisseur : Atelier fictif\nDate : 2026-12-21\nTotal CHF 120.00', 'a_valider'],
  ['Avoir\nFournisseur : Atelier fictif\nDate : 2026-02-31\nTotal CHF 120.00', 'a_verifier'],
  ['Total CHF 100.00\nTVA CHF 8.10\nMontant à payer CHF 108.10', 'a_verifier'],
  ['Total CHF 100.00\nTotal CHF 108.10', 'a_verifier'],
]) {
  test('zéro appel IA pour ' + texte, async () => {
    let appels = 0;
    const resultat = await analyserPieceComptable({ ...rapport, pages: [{ text: texte }] }, {}, () => { appels++; });
    assert.equal(appels, 0);
    assert.equal(resultat.statut, statut);
    if (statut === 'a_valider') assert.deepEqual(resultat, { source: rapport.source, statut, ...exemple, controle: { statut: 'sans_recapitulatif' } });
  });
}

test('un seul appel plafonné pour un TTC explicite avec HT, usage conservé si la sortie est tronquée', async () => {
  const mesures = [];
  const simuler = async (_url, options) => {
    assert.equal(JSON.parse(options.body).max_tokens, 512);
    return Response.json({ choices: [{ finish_reason: 'length' }], usage: { prompt_tokens: 180, completion_tokens: 512 } });
  };
  const piece = { ...rapport, pages: [{ text: 'Total HT CHF 100.00\nTVA CHF 8.10\nTotal TTC CHF 108.10' }] };
  const resultat = await analyserPieceComptable(piece, env, simuler, mesure => mesures.push(mesure));
  assert.equal(resultat.motif, 'Réponse incomplète');
  assert.deepEqual(mesures, [{ evenement: 'appel', model: 'mistralai/Mistral-Small-4-119B-2603' }, { evenement: 'consommation', entree: 180, sortie: 512 }]);
});
for (const [cas, proposition, statut] of [
  ['facture', exemple, 'a_valider'], ['avoir', { ...exemple, type: 'avoir' }, 'a_valider'],
  ['abstention', null, 'a_verifier'], ['citation absente', { ...exemple, extrait: 'autre' }, 'a_verifier'],
  ['date impossible', { ...exemple, date: '2026-02-31' }, 'a_verifier'],
  ['TTC différent de la citation', { ...exemple, montantTtc: '102.00' }, 'a_verifier'],
  ['devise différente de la citation', { ...exemple, devise: 'EUR' }, 'a_verifier'],
]) {
  test(cas, async () => {
    const simuler = async () => Response.json({ choices: [{ finish_reason: 'stop', message: { content: JSON.stringify(proposition) } }] });
    const resultat = await analyserPieceComptable(rapport, env, simuler);
    assert.equal(resultat.statut, statut);
    if (statut === 'a_valider') assert.deepEqual(resultat, { source: rapport.source, statut, ...proposition, controle: { statut: 'sans_recapitulatif' } });
  });
}

for (const [texte, extrait, montantTtc, statut] of [
  ["Total TTC : 1’240,50 CHF", "Total TTC : 1’240,50 CHF", '1240.50', 'a_valider'],
  ['Sous-total CHF 120.00', 'total CHF 120.00', '120.00', 'a_verifier'],
  ['Total CHF 120.00\nTotal CHF 135.00', 'Total CHF 120.00', '120.00', 'a_verifier'],
  ['Total CHF 120.001', 'Total CHF 120.00', '120.00', 'a_verifier'],
]) {
  test('contrôle du total imprimé sur ' + texte, async () => {
    const proposition = { ...exemple, extrait, montantTtc };
    const simuler = async () => Response.json({ choices: [{ finish_reason: 'stop', message: { content: JSON.stringify(proposition) } }] });
    const resultat = await analyserPieceComptable({ ...rapport, pages: [{ text: texte }] }, env, simuler);
    assert.equal(resultat.statut, statut);
  });
}
