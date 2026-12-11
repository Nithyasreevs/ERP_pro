import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AlertTriangle, Award, BookOpen, CalendarDays, CalendarOff, CheckSquare, FileCheck2, FlaskConical, GraduationCap, History, IdCard, IndianRupee, LayoutDashboard, ListTodo, MapPin, MessageSquareWarning, PieChart, Receipt, Send, Settings, ShieldAlert, Users, Wallet, TrendingUp } from 'lucide-react';
import { ROLE_NAVS } from '../../config/navigation.js';
import RoleHeader from '../../components/RoleHeader.jsx';
import OwnerPages from './OwnerPages.jsx';

const icons = { LayoutDashboard, CheckSquare, Calendar: CalendarDays, BookOpen, FlaskConical, GraduationCap, IdCard, TrendingUp, MapPin, IndianRupee, Receipt, PieChart, Wallet, Award, ShieldAlert, Users, ListTodo, CalendarOff, MessageSquareWarning, AlertTriangle, Send, History, Settings };
const alerts = [
  { type: 'UPDATE', message: 'Kitchen maintenance request overdue' },
  { type: 'UPDATE', message: '9 items are waiting for your approval' },
  { type: 'URGENT', message: 'Fire safety licence expires in 18 days' },
];

export default function OwnerApp() {
  const navigate = useNavigate();
  const location = useLocation();
  const [branch, setBranch] = useState('All branches');
  const [menuOpen, setMenuOpen] = useState(false);
  const page = location.pathname.split('/').filter(Boolean)[1] || 'overview';
  const nav = ROLE_NAVS.owner;
  const active = nav.flatMap((group) => group.items).some((item) => item.key === page);
  if (!active) return <Navigate to="/owner/overview" replace />;
  return <div className="role-app">
    <RoleHeader panel="Owner Panel" userName="Owner" alerts={alerts} />
    <div className="role-shell"><aside className={`role-sidebar ${menuOpen ? 'open' : ''}`}>{nav.map((group) => <section className="role-nav-group" key={group.group}><h2>{group.group}</h2>{group.items.map((item) => { const Icon = icons[item.icon] || LayoutDashboard; return <button className={`role-nav-item ${page === item.key ? 'active' : ''}`} key={item.key} onClick={() => { navigate(`/owner/${item.key}`); setMenuOpen(false); }}><Icon size={19} /><span>{item.label}</span>{item.badgeKey === 'approvals' && <small>9</small>}</button>; })}</section>)}</aside>
      <main className="role-main"><button className="role-mobile-menu" onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? 'Close menu' : '☰ Menu'}</button><div className="role-context"><label>Viewing <select value={branch} onChange={(event) => setBranch(event.target.value)}><option>All branches</option><option>Vellore</option><option>Branch B</option><option>Branch C</option><option>Branch D</option></select></label></div><OwnerPages page={page} branch={branch} /></main></div>
  </div>;
}
