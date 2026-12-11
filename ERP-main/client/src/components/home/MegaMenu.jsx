import { ArrowRight } from 'lucide-react';

export default function MegaMenu({ items, onSelectItem }) {
  return (
    <div
      role="region"
      aria-label="Course tracks menu"
      className="absolute left-0 top-full pt-2 w-[540px] max-w-[90vw] z-50"
    >
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[var(--shadow-elevated)] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {items.map((item) => (
          <a
            key={item.title}
            href={item.href}
            onClick={() => onSelectItem?.(item.filter)}
            className="group rounded-xl p-3 border border-transparent hover:border-[var(--line)] hover:bg-[var(--tint)] transition-colors"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[var(--navy)] group-hover:text-[var(--brand)] transition-colors">
                {item.title}
              </p>
              <ArrowRight
                className="h-3.5 w-3.5 text-[var(--muted)] group-hover:text-[var(--brand)] group-hover:translate-x-0.5 transition-all"
                aria-hidden="true"
              />
            </div>
            <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">{item.desc}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
