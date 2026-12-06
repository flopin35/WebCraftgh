/**
 * Seasonal promo settings. Edit here — the banner and home section update automatically
 * and disappear on their own after `endsAt`.
 */
export const CHRISTMAS_PROMO = {
  code: 'MERRY15',
  discountPercent: 15,
  headline: 'Christmas Website Sale',
  // Shown only between these dates (local time).
  startsAt: '2026-12-01T00:00:00',
  endsAt: '2026-12-31T23:59:59',
  terms: 'Valid for new website orders placed by 31 December 2026. Applies to the website build price only; domain and hosting fees are separate. One code per order.',
};

export function isPromoActive(promo = CHRISTMAS_PROMO, now = new Date()) {
  return now >= new Date(promo.startsAt) && now <= new Date(promo.endsAt);
}
