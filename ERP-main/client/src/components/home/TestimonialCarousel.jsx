import { useState } from 'react';
import { ChevronLeft, ChevronRight, GraduationCap, Quote } from 'lucide-react';

const AVATAR_TONES = {
  brand: 'bg-[var(--brand-soft)] text-[var(--brand)] border-[var(--brand)]/25',
  teal: 'bg-[var(--teal-soft)] text-[var(--teal-dark)] border-[var(--teal)]/25',
  navy: 'bg-[var(--navy-soft)] text-[var(--navy)] border-[var(--navy)]/25',
};

function TestimonialCard({ item }) {
  const tone = AVATAR_TONES[item.accent] || AVATAR_TONES.navy;
  return (
    <article className="h-full site-card rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]">
      <div>
        <span className="h-9 w-9 rounded-full bg-[var(--tint)] text-[var(--brand)] inline-flex items-center justify-center mb-4">
          <Quote className="h-4 w-4" aria-hidden="true" />
        </span>

        <p className="text-sm text-[var(--ink)] leading-relaxed">“{item.quote}”</p>
      </div>

      {/* Part 4.5: Two-line wrap on long graduate label (no truncation ellipsis) */}
      <div className="mt-6 pt-4 border-t border-[var(--line)] flex items-start gap-3.5 min-h-[4.75rem]">
        <div
          aria-hidden="true"
          className={`h-12 w-12 rounded-full border font-heading text-sm font-bold inline-flex items-center justify-center shrink-0 ${tone}`}
        >
          {item.initials}
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="font-heading text-sm font-bold text-[var(--navy)] leading-snug">{item.label}</h4>
          <p className="mt-0.5 text-xs font-medium text-[var(--muted)] leading-snug">{item.track}</p>
          <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand)]">
            <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{item.outcome}</span>
          </p>
        </div>
      </div>
    </article>
  );
}

export default function TestimonialCarousel({ items }) {
  const [mobileIndex, setMobileIndex] = useState(0);

  const handlePrev = () => setMobileIndex((prev) => (prev - 1 + items.length) % items.length);
  const handleNext = () => setMobileIndex((prev) => (prev + 1) % items.length);

  return (
    <div>
      <div className="hidden lg:grid lg:grid-cols-3 gap-6 items-stretch">
        {items.map((item) => (
          <TestimonialCard key={item.id} item={item} />
        ))}
      </div>

      <div className="lg:hidden">
        <TestimonialCard item={items[mobileIndex]} />

        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous outcome card"
            className="h-9 w-9 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--navy)] inline-flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-1.5">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Outcome card ${idx + 1}`}
                onClick={() => setMobileIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  mobileIndex === idx ? 'w-5 bg-[var(--brand)]' : 'w-2 bg-[var(--muted)]/35'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next outcome card"
            className="h-9 w-9 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--navy)] inline-flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
