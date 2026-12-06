import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CHRISTMAS_PROMO, isPromoActive } from '../../constants/promo';
import './promo.css';

function useCountdown(end) {
  const [left, setLeft] = useState(() => Math.max(0, new Date(end) - new Date()));
  useEffect(() => {
    const id = setInterval(() => setLeft(Math.max(0, new Date(end) - new Date())), 60000);
    return () => clearInterval(id);
  }, [end]);
  const days = Math.floor(left / 86400000);
  const hours = Math.floor((left % 86400000) / 3600000);
  return { days, hours };
}

export default function ChristmasPromo() {
  const { days, hours } = useCountdown(CHRISTMAS_PROMO.endsAt);
  const [copied, setCopied] = useState(false);
  if (!isPromoActive()) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CHRISTMAS_PROMO.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="christmas" className="xmas section" aria-labelledby="xmas-title">
      <div className="xmas__snow" aria-hidden="true" />
      <div className="container xmas__inner">
        <div className="xmas__content">
          <span className="xmas__label">🎁 Limited-time Christmas offer</span>
          <h2 id="xmas-title" className="xmas__title">
            Start 2027 with a brand-new website — <span>{CHRISTMAS_PROMO.discountPercent}% off</span>
          </h2>
          <p className="xmas__text">
            Give your business the gift of a professional website. Order any template package or custom website before 31 December and save{' '}
            {CHRISTMAS_PROMO.discountPercent}% on the build.
          </p>
          <div className="xmas__code-row">
            <span className="xmas__code">{CHRISTMAS_PROMO.code}</span>
            <button type="button" className="xmas__copy" onClick={copy}>
              {copied ? 'Copied!' : 'Copy code'}
            </button>
          </div>
          <p className="xmas__how">In the website builder the discount is added automatically. For template or custom requests, add the code in your notes and we'll apply it to your quote.</p>
          <div className="xmas__actions">
            <Link to="/build" className="btn btn--lg xmas__btn">
              Build your website
            </Link>
            <Link to="/request" className="btn btn--lg xmas__btn xmas__btn--ghost">
              Choose a template
            </Link>
          </div>
          <p className="xmas__terms">{CHRISTMAS_PROMO.terms}</p>
        </div>
        <div className="xmas__countdown" aria-live="off">
          <span className="xmas__count-label">Offer ends in</span>
          <div className="xmas__count">
            <div>
              <strong>{days}</strong>
              <span>days</span>
            </div>
            <div>
              <strong>{hours}</strong>
              <span>hours</span>
            </div>
          </div>
          <span className="xmas__tree" aria-hidden="true">
            🎄
          </span>
        </div>
      </div>
    </section>
  );
}
