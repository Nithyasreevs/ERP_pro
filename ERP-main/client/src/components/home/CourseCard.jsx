import { ArrowRight, CheckCircle2, Clock, GraduationCap } from 'lucide-react';

export default function CourseCard({ programme, onKnowMore, onApply }) {
  const isHospitality = programme.department === 'Hotel Management';

  return (
    <article className="h-full site-card rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]">
      <div className="relative h-[210px] w-full aspect-[16/9] bg-[var(--tint)] overflow-hidden shrink-0">
        <img
          src={programme.image}
          alt={programme.alt}
          width={programme.width}
          height={programme.height}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span
            className={`rounded-full px-3 py-1 text-[11px] font-bold shadow-xs ${
              isHospitality ? 'bg-[var(--brand)] text-white' : 'bg-[var(--navy)] text-white'
            }`}
          >
            {programme.department}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[var(--ink)] shadow-xs">
            <Clock className="h-3 w-3 text-[var(--brand)]" aria-hidden="true" />
            {programme.duration}
          </span>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        {/* Rule 3.3: min-h-14 keeps 2-line title alignment uniform across all 4 cards */}
        <h3 className="font-heading text-lg font-bold text-[var(--navy)] leading-snug min-h-[3.25rem]">
          {programme.name}
        </h3>

        {programme.eligibility ? (
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--success)]">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{programme.eligibility}</span>
          </p>
        ) : null}

        <p className="mt-2 text-xs sm:text-sm text-[var(--muted)] leading-relaxed flex-1">
          {programme.highlights}
        </p>

        <div className="mt-4 pt-3.5 border-t border-[var(--line)]">
          <div className="flex flex-wrap items-center gap-1.5 mb-3.5 min-h-[1.75rem]">
            <GraduationCap className="h-3.5 w-3.5 text-[var(--teal)] shrink-0" aria-hidden="true" />
            {programme.universities.map((uni) => (
              <span
                key={uni}
                className="rounded-md bg-[var(--tint)] border border-[var(--line)] px-2 py-0.5 text-[11px] font-semibold text-[var(--navy)]"
              >
                {uni}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onKnowMore?.(programme)}
              className="flex-1 rounded-xl border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--navy)] hover:bg-[var(--tint)] px-3 py-2 text-xs font-semibold text-[var(--navy)] transition-colors cursor-pointer whitespace-nowrap"
            >
              Know more
            </button>
            <button
              type="button"
              onClick={() => onApply?.(programme)}
              className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-[var(--brand)] hover:bg-[var(--brand-dark)] px-3 py-2 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Apply</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
