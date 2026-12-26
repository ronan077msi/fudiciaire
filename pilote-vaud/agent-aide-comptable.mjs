// Les trois montants proviennent du récapitulatif OCR. Aucune règle fiscale
// ni aucun taux de TVA ne sont déduits par le vérificateur.
export function lireMontantImprime(texte) {
  const valeur = texte.trim().match(/^(?:([A-Z]{3})\s+)?(\d{1,3}(?:['’ \u00a0\u202f]\d{3})+|\d+)([.,]\d{2})(?:\s+([A-Z]{3}))?$/iu);
  if (!valeur) return null;
  const [, avant, entier, centimes, apres] = valeur;
  if (Boolean(avant) === Boolean(apres)) return null;
  return {
    devise: (avant || apres).toUpperCase(),
    montant: entier.replace(/\D/gu, '').replace(/^0+(?=\d)/u, '') + '.' + centimes.slice(1),
  };
}

export function verifierRecapitulatif(pages, total) {
  const preuves = [];
  for (const { page, texte } of pages) {
    for (const brut of texte.split(/\r?\n/u)) {
      const extrait = brut.trim();
      const champ = /^(?:total\s+)?(HT|TVA)\b\s*:?\s*/iu.exec(extrait);
      if (!champ) continue;
      const type = champ[1].toUpperCase();
      const valeur = lireMontantImprime(extrait.slice(champ[0].length));
      preuves.push({ page, extrait, type, ...valeur });
    }
  }
  if (!preuves.length) return { statut: 'sans_recapitulatif' };
  const ht = preuves.find(p => p.type === 'HT');
  const tva = preuves.find(p => p.type === 'TVA');
  if (preuves.length !== 2 || !ht || !tva || preuves.some(p => p.devise !== total.devise)) {
    return { statut: 'a_verifier', motif: 'Récapitulatif HT et TVA incomplet, ambigu ou en devises différentes', preuves };
  }
  const centimes = montant => BigInt(montant.replace('.', ''));
  const ecart = centimes(total.montantTtc) - centimes(ht.montant) - centimes(tva.montant);
  preuves.push({ type: 'TTC', ...total });
  if (ecart !== 0n) return { statut: 'a_verifier', motif: 'Le TTC diffère de HT + TVA', ecartCentimes: String(ecart), preuves };
  return { statut: 'concordant', preuves };
}
