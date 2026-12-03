// Renseigner uniquement les montants et périodicités validés par le cabinet.
// period accepte "month" ou "year". Une valeur nulle affiche « Sur demande ».
const plans = new Map([
  ['essentielle', { label: 'Domiciliation Essentielle', amount: null, period: null }],
  ['plus', { label: 'Domiciliation Plus', amount: null, period: null }],
  ['accompagnement', { label: 'Domiciliation & Accompagnement', amount: null, period: null }],
]);

export function setupDomiciliationPricing(content) {
  const currency = new Intl.NumberFormat('fr-CH', { style: 'currency', currency: 'CHF' });
  const periods = new Map([['month', 'par mois'], ['year', 'par an']]);

  for (const price of content.querySelectorAll('[data-dom-price]')) {
    const plan = plans.get(price.dataset.domPrice);
    if (!plan) continue;
    const period = periods.get(plan.period);
    if (Number.isFinite(plan.amount) && plan.amount >= 0 && period) {
      price.textContent = `${currency.format(plan.amount)} ${period}`;
    }
  }
}

export function getDomiciliationContactTopic(params) {
  return plans.get(params.get('formule'))?.label ?? 'Domiciliation d’entreprise';
}
