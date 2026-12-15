// Shared role dashboard header with optional session logout handling.
import { LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ACTIVE_BRAND } from '../config/brand.js';

export default function RoleHeader({ panel, userName, alerts = [], onLogout }) {
  const navigate = useNavigate();

  return <header className="role-topbar">
    <div className="role-header">
      <div className="role-brand">
        <img src={ACTIVE_BRAND.logo} alt={`${ACTIVE_BRAND.name} logo`} />
        <span>
          <b>{ACTIVE_BRAND.name}</b>
          <small>{panel} · Kovilpatti Main Campus</small>
        </span>
      </div>
      <div className="role-user">
        <span>{userName}</span>
        <button onClick={async () => { if (onLogout) await onLogout(); navigate('/login'); }}>
          <LogOut size={18} />
          <span>Log out</span>
        </button>
      </div>
    </div>
    <div className="role-alert-strip">
      <strong>ALERTS</strong>
      <div className="role-alert-window">
        <div className="role-alert-track animate-marquee-ticker" aria-hidden="true">
          {[...alerts, ...alerts].map((alert, index) => (
            <span className="role-alert-item" key={`${alert.message}-${index}`}>
              <b className={alert.type === 'URGENT' ? 'urgent' : ''}>{alert.type}</b>
              <span>{alert.message}</span>
            </span>
          ))}
        </div>
      </div>
      <ul className="sr-only">
        {alerts.map((alert) => <li key={`${alert.type}-${alert.message}`}>{alert.type}: {alert.message}</li>)}
      </ul>
    </div>
  </header>;
}
