import { useState } from 'react';
import { BellRing, ExternalLink, Instagram, Star, Youtube } from 'lucide-react';
import { ACTIVE_BRAND } from '../../config/brand';

function StarRatingDisplay({ value }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((idx) => {
        const fillPercent = Math.max(0, Math.min(100, Math.round((value - idx) * 100)));
        return (
          <span key={idx} className="relative inline-block h-4 w-4">
            <Star className="h-4 w-4 text-[var(--line)] fill-[var(--line)]" aria-hidden="true" />
            {fillPercent > 0 ? (
              <span
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${fillPercent}%` }}
              >
                <Star className="h-4 w-4 text-[var(--gold)] fill-[var(--gold)] shrink-0" aria-hidden="true" />
              </span>
            ) : null}
          </span>
        );
      })}
    </div>
  );
}

export default function SocialProofBar({ onNotify }) {
  const [contactInput, setContactInput] = useState('');
  const [error, setError] = useState('');
  const { value, count, checkedOn } = ACTIVE_BRAND.googleRating;

  const handleJoin = (e) => {
    e.preventDefault();
    if (!contactInput.trim()) {
      setError('Enter your WhatsApp number or email address.');
      return;
    }
    setError('');
    onNotify?.('Updates Subscribed', `${contactInput.trim()} added to Campus Alerts.`);
    setContactInput('');
  };

  return (
    <div
      id="social-proof"
      className="site-card rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-[var(--surface)] via-[var(--tint)] to-[var(--surface)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Google Rating linked to Google Maps listing with partial star + checkedOn tooltip */}
        <a
          href={ACTIVE_BRAND.maps.shareUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={`Checked ${checkedOn}`}
          className="lg:col-span-4 flex items-center gap-4 group"
        >
          <div className="h-14 w-14 rounded-2xl bg-[var(--gold-soft)] border border-[var(--gold)]/30 flex flex-col items-center justify-center shrink-0">
            <span className="font-heading text-xl font-bold text-[var(--navy)] leading-none">{value}</span>
            <span className="text-[10px] font-bold text-[#9a6700] mt-0.5">/ 5.0</span>
          </div>
          <div>
            <StarRatingDisplay value={value} />
            <p className="mt-1 font-heading text-sm font-bold text-[var(--navy)] group-hover:text-[var(--brand)] transition-colors inline-flex items-center gap-1.5">
              <span>
                {value} on Google · {count} reviews
              </span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </p>
            <p className="text-xs text-[var(--muted)]">Google Maps listing</p>
          </div>
        </a>

        {/* Social Follow Buttons */}
        <div className="lg:col-span-3 flex flex-wrap items-center gap-2.5">
          <a
            href="#social-proof"
            onClick={(e) => {
              e.preventDefault();
              onNotify?.('Instagram', 'Official Instagram handle opens here once connected.', 'info');
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--brand)] px-4 py-2 text-xs font-semibold text-[var(--navy)] transition-colors"
          >
            <Instagram className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
            <span>Follow Instagram</span>
          </a>

          <a
            href="#social-proof"
            onClick={(e) => {
              e.preventDefault();
              onNotify?.('YouTube', 'Official YouTube channel opens here once connected.', 'info');
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--brand)] px-4 py-2 text-xs font-semibold text-[var(--navy)] transition-colors"
          >
            <Youtube className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" />
            <span>Watch YouTube</span>
          </a>
        </div>

        {/* WhatsApp Channel / Bulletin Box */}
        <div className="lg:col-span-5">
          <form onSubmit={handleJoin} noValidate className="flex flex-col sm:flex-row gap-2">
            <label htmlFor="social-join" className="sr-only">
              WhatsApp number or email for campus alerts
            </label>
            <input
              id="social-join"
              type="text"
              value={contactInput}
              onChange={(e) => setContactInput(e.target.value)}
              placeholder="WhatsApp number or email for alerts"
              className="flex-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-xs sm:text-sm text-[var(--ink)] focus:border-[var(--brand)] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--navy)] hover:bg-[var(--navy-dark)] px-5 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
            >
              <BellRing className="h-3.5 w-3.5 text-[var(--gold)]" aria-hidden="true" />
              <span>Join Updates</span>
            </button>
          </form>
          {error ? <p className="mt-1.5 text-xs font-medium text-[var(--danger)]">{error}</p> : null}
        </div>
      </div>
    </div>
  );
}
