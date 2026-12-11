import { Briefcase, CalendarDays, ClipboardCheck, GraduationCap } from 'lucide-react';

const NEWS_ICONS = {
  ClipboardCheck,
  GraduationCap,
  Briefcase,
};

const TONE_CLASSES = {
  brand: 'from-[var(--brand-soft)] to-white text-[var(--brand)] dark:to-[#1a1f36]',
  navy: 'from-[var(--navy-soft)] to-white text-[var(--navy)] dark:to-[#1a1f36]',
  teal: 'from-[var(--teal-soft)] to-white text-[var(--teal-dark)] dark:to-[#1a1f36]',
};

export default function NewsCard({ item }) {
  const IconComp = NEWS_ICONS[item.icon] || ClipboardCheck;
  const tileStyle = TONE_CLASSES[item.tone] || TONE_CLASSES.brand;

  return (
    <article className="site-card rounded-2xl overflow-hidden flex flex-col sm:flex-row transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)]">
      {/* Branded Category Tile (Part 4.4 — replaces mismatched stock images) */}
      <div
        className={`sm:w-44 md:w-48 shrink-0 py-6 sm:py-4 px-4 bg-gradient-to-br border-b sm:border-b-0 sm:border-r border-[var(--line)] flex flex-col items-center justify-center text-center gap-2 ${tileStyle}`}
      >
        <span className="h-12 w-12 rounded-2xl bg-[var(--surface)] border border-[var(--line)] shadow-xs inline-flex items-center justify-center">
          <IconComp className="h-6 w-6" aria-hidden="true" />
        </span>
        <span className="text-[11px] font-bold uppercase tracking-wider">{item.category}</span>
      </div>

      <div className="p-5 flex flex-col justify-between flex-1">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-[var(--brand-soft)] px-2.5 py-0.5 font-bold text-[var(--brand)]">
              {item.category}
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-[var(--muted)]">
              <CalendarDays className="h-3.5 w-3.5 text-[var(--teal)]" aria-hidden="true" />
              {item.date}
            </span>
          </div>

          <h3 className="mt-2 font-heading text-base font-bold text-[var(--navy)] leading-snug">
            {item.headline}
          </h3>
          <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">{item.summary}</p>
        </div>
      </div>
    </article>
  );
}
