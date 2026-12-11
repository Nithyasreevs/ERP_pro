import { useEffect, useState } from 'react';
import { ChevronDown, Facebook, Instagram, Linkedin, Menu, X, Youtube } from 'lucide-react';
import { ACTIVE_BRAND } from '../../config/brand';
import { MAIN_NAV } from '../../data/home';
import { useLanguage } from '../../i18n/LanguageContext';
import MegaMenu from './MegaMenu';

export default function Header({ onSelectCourseFilter }) {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');

  // Scroll-spy syncing nav state and clean URL hash
  useEffect(() => {
    const sectionIds = MAIN_NAV.map((n) => n.sectionId).filter(Boolean);

    const syncUrlHash = (id) => {
      if (typeof window === 'undefined' || !window.history?.replaceState) return;
      const base = `${window.location.pathname}${window.location.search}`;
      const next = id === 'top' ? base : `${base}#${id}`;
      if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== next) {
        window.history.replaceState(null, '', next);
      }
    };

    const onScrollTopGuard = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if (y < 90) {
        setActiveSection('top');
        syncUrlHash('top');
      }
    };
    onScrollTopGuard();
    window.addEventListener('scroll', onScrollTopGuard, { passive: true });

    let observer;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (window.scrollY < 90) {
            setActiveSection('top');
            syncUrlHash('top');
            return;
          }
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]?.target?.id) {
            const matchedId = visible[0].target.id;
            setActiveSection(matchedId);
            syncUrlHash(matchedId);
          }
        },
        {
          rootMargin: '-88px 0px -55% 0px',
          threshold: [0.05, 0.2, 0.45],
        },
      );

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    }

    return () => {
      window.removeEventListener('scroll', onScrollTopGuard);
      observer?.disconnect();
    };
  }, []);

  const handleNavClick = (sectionId, href, filter) => {
    if (sectionId) setActiveSection(sectionId);
    setMegaOpen(false);
    setMobileOpen(false);
    if (filter) onSelectCourseFilter?.(filter);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      const base = `${window.location.pathname}${window.location.search}`;
      window.history.replaceState(null, '', sectionId === 'top' ? base : href);
    }
  };

  return (
    <div className="bg-[var(--surface)]">
      {/* Row 1: Brand Header matching reference screenshot */}
      <div className="py-3.5 bg-[var(--surface)] border-b border-[var(--line)]">
        <div className="site-container flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={() => handleNavClick('top', '#top')}
            className="flex items-center gap-3.5 min-w-0 group"
          >
            <img
              src={ACTIVE_BRAND.logo}
              alt={`${ACTIVE_BRAND.name} crest`}
              width={64}
              height={64}
              className="h-14 w-14 sm:h-16 sm:w-16 rounded-full object-cover border-2 border-[#f1e4e4] bg-white p-0.5 shrink-0"
            />
            <div className="min-w-0 leading-tight">
              <p className="font-heading text-lg sm:text-2xl font-extrabold text-[var(--brand)] tracking-wide leading-none">
                OSCAR
              </p>
              <p className="font-heading text-sm sm:text-base font-bold text-[var(--navy)] mt-0.5 truncate">
                Institute of Science &amp; Management
              </p>
              <p className="hidden sm:block text-xs text-[var(--muted)] font-medium mt-0.5 truncate">
                “{ACTIVE_BRAND.tagline}” · Hotel Management &amp; Paramedical Sciences
              </p>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-3.5 shrink-0">
            <div className="flex items-center gap-1.5">
              {[
                { label: 'LinkedIn', Icon: Linkedin, bg: 'bg-[#0a66c2]' },
                { label: 'Facebook', Icon: Facebook, bg: 'bg-[#1877f2]' },
                { label: 'Instagram', Icon: Instagram, bg: 'bg-[#e1306c]' },
                { label: 'YouTube', Icon: Youtube, bg: 'bg-[#dc2626]' },
              ].map((social) => {
                const IconComp = social.Icon;
                return (
                  <a
                    key={social.label}
                    href="#social-proof"
                    aria-label={social.label}
                    className={`h-7 w-7 rounded-full text-white inline-flex items-center justify-center transition-transform hover:-translate-y-0.5 ${social.bg}`}
                  >
                    <IconComp className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <div className="border-2 border-[#0b2e6b] dark:border-[var(--navy)] rounded-md px-3 py-1 text-center leading-tight bg-[#f8fbff] dark:bg-[var(--tint)]">
              <span className="block text-[9px] font-bold uppercase tracking-wider text-[var(--muted)]">
                Affiliated To
              </span>
              <strong className="text-[11px] font-extrabold text-[#0b2e6b] dark:text-[var(--navy)] tracking-wide">
                ALAGAPPA · BSS · LINGAYA · BEST
              </strong>
            </div>

            <a
              href="#contact"
              onClick={() => handleNavClick('contact', '#contact')}
              className="inline-flex items-center justify-center rounded-md bg-[var(--brand)] hover:bg-[var(--brand-dark)] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-xs transition-colors"
            >
              {t.hero.applyCta}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden h-10 w-10 rounded-lg bg-[#0b2e6b] text-white inline-flex items-center justify-center cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Row 2: Sticky Deep Navy Primary Navbar matching reference screenshot */}
      <header
        className={`sticky top-0 z-40 bg-[#0b2e6b] text-white transition-shadow ${
          scrolled ? 'shadow-lg' : ''
        }`}
      >
        <div className="site-container">
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center justify-center gap-0.5">
            {MAIN_NAV.map((item) => {
              const label = t.nav[item.key] || item.label;
              const isActive = activeSection === item.sectionId;

              return item.hasMegaMenu ? (
                <div
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setMegaOpen((v) => !v)}
                    aria-expanded={megaOpen}
                    className={`relative px-3.5 py-3 text-[13px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                      isActive || megaOpen
                        ? 'bg-white/15 text-white border-b-2 border-[var(--gold)]'
                        : 'text-white/95 hover:bg-white/12'
                    }`}
                  >
                    <span>{label}</span>
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  {megaOpen ? (
                    <MegaMenu
                      items={item.dropdown}
                      onSelectItem={(filter) => handleNavClick(item.sectionId, item.href, filter)}
                    />
                  ) : null}
                </div>
              ) : (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => handleNavClick(item.sectionId, item.href)}
                  className={`px-3.5 py-3 text-[13px] font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-white/15 text-white border-b-2 border-[var(--gold)]'
                      : 'text-white/95 hover:bg-white/12'
                  }`}
                >
                  {label}
                </a>
              );
            })}
          </nav>

          {mobileOpen ? (
            <div className="lg:hidden py-3 border-t border-white/15 space-y-1">
              {MAIN_NAV.map((item) => {
                const label = t.nav[item.key] || item.label;
                const isActive = activeSection === item.sectionId;
                return (
                  <div key={item.key}>
                    <a
                      href={item.href}
                      onClick={() => handleNavClick(item.sectionId, item.href)}
                      className={`block rounded-md px-3 py-2 text-sm font-semibold ${
                        isActive ? 'bg-white/15 text-[var(--gold)]' : 'text-white hover:bg-white/10'
                      }`}
                    >
                      {label}
                    </a>
                    {item.dropdown ? (
                      <div className="pl-4 pb-1 space-y-1">
                        {item.dropdown.map((sub) => (
                          <a
                            key={sub.title}
                            href={sub.href}
                            onClick={() => handleNavClick(item.sectionId, sub.href, sub.filter)}
                            className="block rounded-md px-3 py-1.5 text-xs font-medium text-white/80 hover:text-white"
                          >
                            {sub.title}
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}

              <div className="pt-2">
                <a
                  href="#contact"
                  onClick={() => handleNavClick('contact', '#contact')}
                  className="w-full inline-flex items-center justify-center rounded-md bg-[var(--brand)] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                >
                  {t.hero.applyCta}
                </a>
              </div>
            </div>
          ) : null}
        </div>
      </header>
    </div>
  );
}
