import { Hospital, Hotel, Microscope, Palmtree, Plane } from 'lucide-react';

const CATEGORY_ICONS = {
  Hotel,
  Hospital,
  Microscope,
  Plane,
  Palmtree,
};

export default function LogoMarquee({ partners }) {
  return (
    <div
      aria-label="Placement and industrial exposure recruiter sectors"
      className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-stretch">
        {partners.map((partner) => {
          const IconComp = CATEGORY_ICONS[partner.icon] || Hotel;
          return (
            <div
              key={partner.id}
              className="h-full rounded-xl border border-[var(--line)] bg-[var(--tint)]/70 hover:bg-[var(--surface)] hover:border-[var(--navy)]/35 p-4 flex items-center gap-3 transition-all"
            >
              <span className="h-10 w-10 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-[var(--brand)] inline-flex items-center justify-center shrink-0 shadow-xs">
                <IconComp className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-heading text-sm font-bold text-[var(--navy)] leading-tight">
                  {partner.name}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--muted)] leading-snug">{partner.sector}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
