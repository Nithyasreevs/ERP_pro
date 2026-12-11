import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AlertTriangle, Award, CalendarDays, CalendarOff, FileCheck2, GraduationCap, IdCard, LayoutDashboard, ListTodo, MapPin, MessageSquareWarning, Send, ShieldAlert, Wallet, TrendingUp } from 'lucide-react';
import { getNavForUser } from '../../config/navigation.js';
import RoleHeader from '../../components/RoleHeader.jsx';
import MarketingPages from './MarketingPages.jsx';

const icons = { LayoutDashboard, GraduationCap, TrendingUp, MapPin, FileCheck2, Calendar: CalendarDays, AlertTriangle, IdCard, ListTodo, CalendarOff, Award, MessageSquareWarning, ShieldAlert, Wallet, Send };
const alerts = [
  { type: 'UPDATE', message: '3 enquiry follow-ups are due today' },
  { type: 'UPDATE', message: '3 assigned tasks are due soon' },
  { type: 'URGENT', message: 'December admission target needs attention' },
];

export default function MarketingApp() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const page = location.pathname.split('/').filter(Boolean)[1] || 'overview';
  const nav = getNavForUser({ role: 'admin', isMarketing: true });
  const active = nav.flatMap((group) => group.items).some((item) => item.key === page);
  if (!active) return <Navigate to="/marketing/overview" replace />;
  return <div className="role-app">
    <RoleHeader panel="Marketing Panel" userName="Meena Selvam" alerts={alerts} />
    <div className="role-shell"><aside className={`role-sidebar ${menuOpen ? 'open' : ''}`}>{nav.map((group) => <section className="role-nav-group" key={group.group}><h2>{group.group}</h2>{group.items.map((item) => { const Icon = icons[item.icon] || LayoutDashboard; return <button className={`role-nav-item ${page === item.key ? 'active' : ''}`} key={item.key} onClick={() => { navigate(`/marketing/${item.key}`); setMenuOpen(false); }}><Icon size={19} /><span>{item.label}</span></button>; })}</section>)}</aside>
      <main className="role-main"><button className="role-mobile-menu" onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? 'Close menu' : '☰ Menu'}</button><MarketingPages page={page} /></main></div>
  </div>;
}
