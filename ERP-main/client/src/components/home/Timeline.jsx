import { Award, BookOpen, Building2, ClipboardCheck, FlaskConical } from 'lucide-react';

const STEP_ICONS = {
  BookOpen,
  FlaskConical,
  Building2,
  ClipboardCheck,
  Award,
};

export default function Timeline({ steps }) {
  return (
    <div className="relative">
      {/* Desktop horizontal connecting track */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-[var(--line)] via-[var(--teal)] to-[var(--brand)]"
      />

      {/* Mobile vertical connecting track */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute top-6 bottom-6 left-7 w-0.5 bg-gradient-to-b from-[var(--line)] via-[var(--teal)] to-[var(--brand)]"
      />

      <ol className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative z-10">
        {steps.map((item) => {
          const IconComp = STEP_ICONS[item.icon] || BookOpen;
          const isFinal = Boolean(item.highlight);

          return (
            <li
              key={item.step}
              className="flex lg:flex-col items-start lg:items-center lg:text-center gap-4 lg:gap-0 pl-1 lg:pl-0"
            >
              <div className="relative shrink-0 flex items-center justify-center">
                <div
                  className={`h-14 w-14 lg:h-16 lg:w-16 rounded-full flex items-center justify-center border-4 transition-transform duration-300 hover:scale-105 ${
                    isFinal
                      ? 'bg-[var(--brand)] border-[var(--brand-soft)] text-white shadow-lg'
                      : 'bg-[var(--surface)] border-[var(--line)] text-[var(--navy)] shadow-sm'
                  }`}
                >
                  <IconComp className="h-6 w-6" aria-hidden="true" />
                </div>
                <span
                  className={`absolute -top-1 -right-1 h-6 w-6 rounded-full text-[11px] font-bold inline-flex items-center justify-center border-2 border-[var(--surface)] ${
                    isFinal
                      ? 'bg-[var(--gold)] text-[var(--ink)]'
                      : 'bg-[var(--navy)] text-white'
                  }`}
                >
                  {item.step}
                </span>
              </div>

              <div
                className={`lg:mt-5 w-full rounded-2xl p-4 sm:p-5 border transition-colors ${
                  isFinal
                    ? 'bg-gradient-to-b from-[var(--brand-soft)] to-[var(--surface)] border-[var(--brand)]/40 shadow-md'
                    : 'bg-[var(--surface)] border-[var(--line)] shadow-xs'
                }`}
              >
                <h3
                  className={`font-heading text-base font-bold ${
                    isFinal ? 'text-[var(--brand)]' : 'text-[var(--navy)]'
                  }`}
                >
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-[var(--muted)] leading-relaxed">{item.caption}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
