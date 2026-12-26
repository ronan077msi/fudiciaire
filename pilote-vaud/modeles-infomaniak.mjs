export const mistralSmall = 'mistralai/Mistral-Small-4-119B-2603';
export const qwen397 = 'Qwen/Qwen3.5-397B-A17B-FP8';

export function choisirModele(modele = mistralSmall) {
  if (modele !== mistralSmall && modele !== qwen397) throw new Error('Modèle Infomaniak non autorisé.');
  return modele;
}
