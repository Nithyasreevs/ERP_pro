import { useState } from 'react';
import { ArrowRight, Building2, Quote, X } from 'lucide-react';
import { ACTIVE_BRAND } from '../../config/brand';
import { LEADERSHIP_MESSAGE } from '../../data/leadership';

export default function DirectorMessage() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="site-card rounded-3xl overflow-hidden bg-[var(--surface)] p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Neutral Branded Management Avatar Tile (Rule 2a — no stock face photo) */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="w-56 sm:w-64 aspect-[5/6] rounded-2xl border border-[var(--line)] bg-gradient-to-br from-[var(--navy-soft)] via-[var(--tint)] to-[var(--brand-soft)] flex flex-col items-center justify-center p-6 text-center shadow-sm">
              <div className="h-24 w-24 rounded-full bg-[var(--surface)] border-2 border-[var(--brand)]/25 shadow-sm flex items-center justify-center">
                <img
                  src={ACTIVE_BRAND.logo}
                  alt={`${ACTIVE_BRAND.name} emblem`}
                  width={84}
                  height={84}
                  loading="lazy"
                  className="h-20 w-20 rounded-full object-cover"
                />
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] border border-[var(--line)] px-3 py-1 text-xs font-bold text-[var(--navy)]">
                <Building2 className="h-3.5 w-3.5 text-[var(--brand)]" aria-hidden="true" />
                <span>{ACTIVE_BRAND.trustName}</span>
              </span>
              <p className="mt-2 text-xs text-[var(--muted)]">{ACTIVE_BRAND.name}</p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-soft)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
              <Quote className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{LEADERSHIP_MESSAGE.eyebrow}</span>
            </div>

            <h2 className="font-heading font-bold text-[var(--navy)] leading-tight">
              {LEADERSHIP_MESSAGE.heading}
            </h2>

            <blockquote className="text-base sm:text-lg text-[var(--ink)] leading-relaxed max-w-3xl">
              “{LEADERSHIP_MESSAGE.quote}”
            </blockquote>

            <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--line)]">
              <div>
                {LEADERSHIP_MESSAGE.personalName ? (
                  <p className="font-heading text-base font-bold text-[var(--navy)]">
                    {LEADERSHIP_MESSAGE.personalName}
                  </p>
                ) : null}
                <p className="text-xs font-semibold text-[var(--muted)]">
                  {LEADERSHIP_MESSAGE.personalTitle || ACTIVE_BRAND.trustName}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--brand)] hover:text-[var(--brand)] px-5 py-2.5 text-xs font-semibold text-[var(--navy)] transition-colors cursor-pointer self-start sm:self-auto"
              >
                <span>Read full message</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={LEADERSHIP_MESSAGE.heading}
          className="fixed inset-0 z-50 bg-[#071022]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-3xl bg-[var(--surface)] border border-[var(--line)] p-6 sm:p-8 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--brand)]">
                  {LEADERSHIP_MESSAGE.eyebrow}
                </p>
                <h3 className="font-heading text-xl font-bold text-[var(--navy)] mt-1">
                  {LEADERSHIP_MESSAGE.heading}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close management message"
                className="h-9 w-9 rounded-full border border-[var(--line)] text-[var(--navy)] hover:bg-[var(--tint)] inline-flex items-center justify-center cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-[var(--ink)] leading-relaxed">
              {LEADERSHIP_MESSAGE.fullMessage.map((para) => (
                <p key={para.slice(0, 20)}>{para}</p>
              ))}
            </div>

            <div className="pt-3 border-t border-[var(--line)]">
              <p className="text-xs font-semibold text-[var(--muted)]">
                {LEADERSHIP_MESSAGE.personalName || ACTIVE_BRAND.trustName}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
