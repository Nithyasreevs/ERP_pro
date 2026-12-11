import { MapPin, Phone } from 'lucide-react';
import { ACTIVE_BRAND } from '../../config/brand';

export default function UtilityBar() {
  return (
    <div className="bg-[#f8fbff] border-b border-[#e5eef8] text-xs text-[var(--muted)]">
      <div className="site-container py-1.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium text-[var(--muted)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--brand)]" aria-hidden="true" />
            <span>Kovilpatti, Tamil Nadu</span>
          </span>
          <a
            href={`tel:${ACTIVE_BRAND.phone.replace(/\s+/g, '')}`}
            className="hidden sm:inline-flex items-center gap-1 font-semibold text-[var(--ink)] hover:text-[var(--brand)] transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-[var(--brand)]" aria-hidden="true" />
            <span>{ACTIVE_BRAND.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
