import { MapPin } from 'lucide-react';

export default function EventItem({ item }) {
  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5 flex items-center gap-3.5 hover:border-[var(--teal)]/50 transition-colors">
      <div className="h-13 w-13 shrink-0 rounded-xl bg-[var(--navy-soft)] border border-[var(--line)] flex flex-col items-center justify-center text-center">
        <span className="font-heading text-base font-bold text-[var(--navy)] leading-none">{item.day}</span>
        <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[var(--brand)] leading-none">
          {item.month}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <h4 className="font-heading text-sm font-bold text-[var(--navy)] leading-snug">{item.title}</h4>
        <p className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--muted)]">
          <MapPin className="h-3.5 w-3.5 text-[var(--teal)] shrink-0" aria-hidden="true" />
          <span className="truncate">{item.venue}</span>
        </p>
      </div>
    </div>
  );
}
