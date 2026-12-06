import { useState } from 'react';
import { CHRISTMAS_PROMO, isPromoActive } from '../../constants/promo';
import './promo.css';

const KEY = 'webcraft_xmasBannerDismissed';

export default function ChristmasBanner() {
  const [hidden, setHidden] = useState(() => {
    try {
      return sessionStorage.getItem(KEY) === '1';
    } catch {
      return false;
    }
  });
  if (hidden || !isPromoActive()) return null;

  const dismiss = () => {
    setHidden(true);
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <div className="xmas-banner" role="region" aria-label="Christmas offer">
      <p>
        <span aria-hidden="true">🎄</span> <strong>{CHRISTMAS_PROMO.discountPercent}% off</strong> every new website this Christmas — code{' '}
        <strong className="xmas-banner__code">{CHRISTMAS_PROMO.code}</strong>
        <a href="/#christmas" className="xmas-banner__link">
          See the offer
        </a>
      </p>
      <button type="button" className="xmas-banner__close" onClick={dismiss} aria-label="Dismiss Christmas offer">
        ×
      </button>
    </div>
  );
}
