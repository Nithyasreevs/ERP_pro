import { useEffect, useRef, useState } from 'react';
import { Award, Building2, GraduationCap, Handshake } from 'lucide-react';

const STAT_ICONS = {
  Award,
  Building2,
  Handshake,
  GraduationCap,
};

const ICON_DISC = [
  'bg-[var(--brand-soft)] text-[var(--brand)]',
  'bg-[var(--navy-soft)] text-[var(--navy)]',
  'bg-[var(--teal-soft)] text-[var(--teal-dark)]',
  'bg-[var(--gold-soft)] text-[#9a6700]',
];

export default function StatCounter({ item, index = 0 }) {
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);
  const IconComp = STAT_ICONS[item.icon] || Award;
  const discClass = ICON_DISC[index % ICON_DISC.length];
  const numberTone = index % 2 === 0 ? 'text-[var(--brand)]' : 'text-[var(--navy)]';

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setDisplay(item.value);
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started) {
          setStarted(true);
          const duration = 900;
          const startTime = performance.now();
          const animate = (now) => {
            const progress = Math.min(1, (now - startTime) / duration);
            const eased = 1 - (1 - progress) ** 3;
            setDisplay(Math.round(eased * item.value));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [item.value, started]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center px-4 py-4">
      <span className={`h-9 w-9 rounded-xl inline-flex items-center justify-center mb-2 ${discClass}`}>
        <IconComp className="h-4 w-4" aria-hidden="true" />
      </span>
      <p className={`font-heading text-2xl sm:text-3xl font-bold tracking-tight ${numberTone}`}>
        {display}
        {item.suffix}
      </p>
      <p className="mt-1 text-xs sm:text-[13px] font-bold text-[var(--ink)]">{item.label}</p>
      {item.note ? <p className="mt-0.5 text-xs text-[var(--muted)]">{item.note}</p> : null}
    </div>
  );
}
