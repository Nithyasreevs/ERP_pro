export default function OwnerMetric({ icon, label, value, detail, color = '', onClick }) {
  const content = <><span className={`role-stat-icon ${color}`}>{icon}</span><small>{label}</small><b>{value}</b><span>{detail}</span></>;
  return onClick
    ? <button type="button" className="role-stat-card role-stat-button" onClick={onClick}>{content}</button>
    : <article className="role-stat-card">{content}</article>;
}
