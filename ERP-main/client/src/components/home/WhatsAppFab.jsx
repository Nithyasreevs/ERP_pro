import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { ACTIVE_BRAND } from '../../config/brand';

export default function WhatsAppFab() {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > 140);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waUrl = `https://wa.me/${ACTIVE_BRAND.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    `Hello ${ACTIVE_BRAND.shortName}, I would like admission details.`,
  )}`;

  // Rule 3.4: 12 px vertical gap (gap-3), WhatsApp collapses to icon-only circle after first scroll
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      {scrolledPastHero ? (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="h-11 w-11 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--navy)] shadow-lg hover:bg-[var(--navy)] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      ) : null}

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp admission enquiry"
        className={`h-12 rounded-full bg-[#1E7A50] hover:bg-[#17623f] text-white shadow-xl inline-flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 ${
          scrolledPastHero ? 'w-12 px-0' : 'w-12 sm:w-auto sm:px-4'
        }`}
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        {!scrolledPastHero ? (
          <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">WhatsApp Enquiry</span>
        ) : null}
      </a>
    </div>
  );
}
