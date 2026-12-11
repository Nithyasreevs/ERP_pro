import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Award, BookOpen, CalendarDays, CalendarOff, CheckSquare, FlaskConical, LayoutDashboard, ListTodo, Megaphone, MessageSquareWarning, ShieldAlert, Wallet } from 'lucide-react';
import { ROLE_NAVS } from '../../config/navigation.js';
import RoleHeader from '../../components/RoleHeader.jsx';
import TeacherPages from './TeacherPages.jsx';

const icons = { LayoutDashboard, Calendar: CalendarDays, FlaskConical, BookOpen, Megaphone, Award, CalendarOff, MessageSquareWarning, ShieldAlert, Wallet, CheckSquare, ListTodo };
const alerts = [
  { type: 'URGENT', message: 'Earlier classes still show Planned' },
  { type: 'UPDATE', message: 'Weekly assignment plans need updating this month' },
];

export default function TeacherApp() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const page = location.pathname.split('/').filter(Boolean)[1] || 'overview';
  const nav = ROLE_NAVS.teacher;
  const active = nav.flatMap((group) => group.items).some((item) => item.key === page);
  if (!active) return <Navigate to="/staff/overview" replace />;
  return <div className="role-app">
    <RoleHeader panel="Teaching Staff Panel" userName="Suresh Babu" alerts={alerts} />
    <div className="role-shell"><aside className={`role-sidebar ${menuOpen ? 'open' : ''}`}>{nav.map((group) => <section className="role-nav-group" key={group.group}><h2>{group.group}</h2>{group.items.map((item) => { const Icon = icons[item.icon] || LayoutDashboard; return <button className={`role-nav-item ${page === item.key ? 'active' : ''}`} key={item.key} onClick={() => { navigate(`/staff/${item.key}`); setMenuOpen(false); }}><Icon size={19} /><span>{item.label}</span></button>; })}</section>)}</aside>
      <main className="role-main"><button className="role-mobile-menu" onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? 'Close menu' : '☰ Menu'}</button><TeacherPages page={page} /></main></div>
  </div>;
}
