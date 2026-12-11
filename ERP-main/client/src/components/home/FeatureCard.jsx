import { Award, Briefcase, Building2, FlaskConical } from 'lucide-react';

const ICON_MAP = {
  FlaskConical,
  Building2,
  Briefcase,
  Award,
};

const ACCENT_MAP = {
  brand: 'bg-[var(--brand-soft)] text-[var(--brand)]',
  navy: 'bg-[var(--navy-soft)] text-[var(--navy)]',
  teal: 'bg-[var(--teal-soft)] text-[var(--teal-dark)]',
  gold: 'bg-[var(--gold-soft)] text-[#9a6700]',
};

export default function FeatureCard({ feature }) {
  const IconComp = ICON_MAP[feature.icon] || FlaskConical;
  const discClass = ACCENT_MAP[feature.accent] || ACCENT_MAP.brand;

  return (
    <article className="h-full site-card rounded-2xl p-6 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]">
      <div className={`h-12 w-12 rounded-2xl inline-flex items-center justify-center ${discClass}`}>
        <IconComp className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 font-heading text-lg font-bold text-[var(--navy)]">{feature.title}</h3>
      <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed flex-1">{feature.description}</p>
    </article>
  );
}
