export default function MarketingMetric({ icon, title, value, note, tone = '' }) {
  return <article className="role-stat-card"><span className={`role-stat-icon ${tone}`}>{icon}</span><small>{title}</small><b>{value}</b><span>{note}</span></article>;
}
