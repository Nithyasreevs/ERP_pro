import { useState } from 'react';
import { ExternalLink, Facebook, Instagram, Linkedin, Mail, MapPin, Navigation, Phone, Youtube } from 'lucide-react';
import { ACTIVE_BRAND } from '../../config/brand';
import { PROGRAMMES } from '../../data/programmes';

export default function Footer({ onSelectCourseFilter, onNotify }) {
  const [mapError, setMapError] = useState(false);
  const activeEmbedSrc = ACTIVE_BRAND.maps.officialEmbedSrc || ACTIVE_BRAND.maps.embedSrc;

  return (
    <footer
      id="footer"
      className="bg-[var(--footer-bg)] text-[var(--footer-ink)] pt-14 pb-24 lg:pb-20 border-t border-white/10"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/15">
          {/* Column 1: Brand + Real Contact Info + Social + App Store / Google Play Badges */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={ACTIVE_BRAND.logo}
                alt={`${ACTIVE_BRAND.name} logo`}
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12 rounded-full object-cover border border-white/25 bg-white shrink-0"
              />
              <div>
                <h2 className="font-heading text-base font-bold text-white leading-tight" style={{ fontSize: '1.05rem' }}>
                  {ACTIVE_BRAND.name}
                </h2>
                <p className="text-xs text-[var(--footer-muted)]">{ACTIVE_BRAND.trustName}</p>
              </div>
            </div>

            <ul className="space-y-2.5 text-sm text-[var(--footer-muted)]">
              <li>
                <a
                  href={ACTIVE_BRAND.maps.shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 hover:text-white transition-colors"
                >
                  <MapPin className="h-4 w-4 text-[var(--gold)] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{ACTIVE_BRAND.address}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${ACTIVE_BRAND.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[var(--gold)] shrink-0" aria-hidden="true" />
                  <span>{ACTIVE_BRAND.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${ACTIVE_BRAND.email}`}
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[var(--gold)] shrink-0" aria-hidden="true" />
                  <span>{ACTIVE_BRAND.email}</span>
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-2.5 pt-1">
              {[
                { label: 'Facebook', Icon: Facebook },
                { label: 'Instagram', Icon: Instagram },
                { label: 'YouTube', Icon: Youtube },
                { label: 'LinkedIn', Icon: Linkedin },
              ].map((social) => {
                const IconComp = social.Icon;
                return (
                  <a
                    key={social.label}
                    href="#social-proof"
                    aria-label={social.label}
                    className="h-9 w-9 rounded-full bg-white/10 hover:bg-[var(--brand)] text-white inline-flex items-center justify-center transition-colors"
                  >
                    <IconComp className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            {/* Google Play & App Store badges moved to Footer */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNotify?.('Android Companion App', 'Login opens in the next phase.', 'info')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#070d1a] hover:bg-black px-3.5 py-2 text-left text-white border border-white/20 transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0" aria-hidden="true">
                  <path fill="#34A853" d="M3.6 2.3L14 12 3.6 21.7c-.4-.4-.6-1-.6-1.7V4c0-.7.2-1.3.6-1.7z" />
                  <path fill="#FBBC04" d="M17.8 8.4L14 12l3.8 3.6 3.1-1.8c.9-.5.9-1.5 0-2.1l-3.1-3.3z" />
                  <path fill="#EA4335" d="M14 12L3.6 21.7c.5.4 1.2.4 2 0L17.8 15.6 14 12z" />
                  <path fill="#4285F4" d="M3.6 2.3L14 12l3.8-3.6L5.6 2.3c-.8-.4-1.5-.4-2 0z" />
                </svg>
                <span>
                  <span className="block text-[8px] uppercase tracking-wider text-white/75 leading-none">
                    Get it on
                  </span>
                  <span className="block font-heading text-xs font-bold leading-tight mt-0.5">
                    Google Play
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNotify?.('iOS Companion App', 'Login opens in the next phase.', 'info')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0b1324] hover:bg-black px-3.5 py-2 text-left text-white border border-white/20 transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-white shrink-0" aria-hidden="true">
                  <path d="M16.37 12.64c-.02-2.1 1.72-3.12 1.8-3.17-.98-1.43-2.5-1.63-3.04-1.65-1.28-.13-2.52.77-3.17.77-.66 0-1.66-.75-2.74-.73-1.4.02-2.7.82-3.42 2.08-1.47 2.55-.38 6.32 1.04 8.39.7 1.01 1.53 2.15 2.62 2.11 1.06-.04 1.46-.68 2.74-.68 1.27 0 1.64.68 2.75.65 1.14-.02 1.85-1.02 2.54-2.04.81-1.18 1.14-2.32 1.16-2.38-.03-.01-2.22-.85-2.24-3.35zM14.28 6.46c.57-.7.96-1.66.85-2.63-.82.03-1.83.55-2.42 1.24-.52.6-.98 1.58-.86 2.53.92.07 1.86-.45 2.43-1.14z" />
                </svg>
                <span>
                  <span className="block text-[8px] uppercase tracking-wider text-white/75 leading-none">
                    Download on the
                  </span>
                  <span className="block font-heading text-xs font-bold leading-tight mt-0.5">
                    App Store
                  </span>
                </span>
              </button>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--footer-muted)]">
              {[
                { label: 'Why Oscar?', href: '#why-oscar' },
                { label: 'Academics', href: '#academics' },
                { label: 'Campus Life', href: '#campus-life' },
                { label: 'Regional Centres', href: '#admission-contacts' },
                { label: 'Recruiters', href: '#recruiters' },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programmes */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold text-white uppercase tracking-wider mb-4">
              Programmes
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--footer-muted)]">
              {PROGRAMMES.map((prog) => (
                <li key={prog.id}>
                  <a
                    href="#why-oscar"
                    onClick={() => onSelectCourseFilter?.(prog.department)}
                    className="hover:text-white transition-colors inline-flex flex-col"
                  >
                    <span>{prog.name}</span>
                    <span className="text-[11px] opacity-75">{prog.duration}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 (Right Side): Embedded Kovilpatti Google Map */}
          <div className="lg:col-span-4 space-y-2.5">
            <div className="relative h-[220px] w-full rounded-2xl overflow-hidden border border-white/20 bg-white shadow-lg">
              <a
                href={ACTIVE_BRAND.maps.shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 rounded-lg bg-white/95 hover:bg-white px-3 py-1.5 text-xs font-bold text-[#0b2e6b] shadow-md transition-colors"
              >
                <span>Open in Maps</span>
                <ExternalLink className="h-3.5 w-3.5 text-[var(--brand)]" aria-hidden="true" />
              </a>

              {!mapError ? (
                <iframe
                  src={activeEmbedSrc}
                  title="Map showing Oscar Institute of Science and Management, Kovilpatti"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  onError={() => setMapError(true)}
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#f4f8ff] text-[#0f2547]">
                  <MapPin className="h-6 w-6 text-[var(--brand)] mb-1.5" aria-hidden="true" />
                  <p className="font-heading text-xs font-bold">{ACTIVE_BRAND.name}</p>
                  <p className="mt-1 text-[11px] text-[#51627f]">{ACTIVE_BRAND.shortAddress}</p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <a
                href={ACTIVE_BRAND.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[var(--gold)] hover:text-white transition-colors"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Get directions to Kovilpatti campus</span>
              </a>
              <span className="text-[11px] text-[var(--footer-muted)]">Suba Nagar Main Rd</span>
            </div>
          </div>
        </div>

        {/* Dedicated policy row below columns */}
        <div className="pt-6 space-y-2 text-xs text-[var(--footer-muted)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p>© 2026 {ACTIVE_BRAND.trustName}. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#admissions" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#admissions" className="hover:text-white transition-colors">
                Admissions Policy
              </a>
            </div>
          </div>
          <p className="leading-relaxed text-white/85">
            Academic Policy: All courses are affiliated and approved by Universities or Statutory Departments. Fees once paid are non-refundable.
          </p>
        </div>
      </div>
    </footer>
  );
}
