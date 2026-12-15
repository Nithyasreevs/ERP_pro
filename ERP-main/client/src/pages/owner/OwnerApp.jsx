// Loads the authenticated owner's branches and hosts the Owner dashboard.
import { useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AlertTriangle, Award, BookOpen, CalendarDays, CalendarOff, CheckSquare, FlaskConical, GraduationCap, History, IdCard, IndianRupee, LayoutDashboard, ListTodo, MapPin, MessageSquareWarning, PieChart, Receipt, Send, Settings, ShieldAlert, Users, Wallet, TrendingUp } from 'lucide-react';
import { ROLE_NAVS } from '../../config/navigation.js';
import { apiRequest } from '../../api/client.js';
import { useAuth } from '../../context/AuthContext.jsx';
import RoleHeader from '../../components/RoleHeader.jsx';
import OwnerPages from './OwnerPages.jsx';

const icons = { LayoutDashboard, CheckSquare, Calendar: CalendarDays, BookOpen, FlaskConical, GraduationCap, IdCard, TrendingUp, MapPin, IndianRupee, Receipt, PieChart, Wallet, Award, ShieldAlert, Users, ListTodo, CalendarOff, MessageSquareWarning, AlertTriangle, Send, History, Settings };

export default function OwnerApp() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, ready, logout } = useAuth();
  const [branches, setBranches] = useState([]);
  const [branch, setBranch] = useState('all');
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState({ loading: true, error: '' });
  const page = location.pathname.split('/').filter(Boolean)[1] || 'overview';
  const nav = ROLE_NAVS.owner;
  const active = nav.flatMap((group) => group.items).some((item) => item.key === page);

  useEffect(() => {
    if (!ready || user?.role !== 'OWNER') return;
    apiRequest('/branches').then(({ branches: items }) => {
      setBranches(items);
      setStatus({ loading: false, error: '' });
    }).catch((error) => setStatus({ loading: false, error: error.message }));
  }, [ready, user]);

  if (!ready) return <main className="role-main" aria-live="polite">Restoring session…</main>;
  if (!user || user.role !== 'OWNER') return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (!active) return <Navigate to="/owner/overview" replace />;
  if (status.loading) return <main className="role-main" aria-live="polite">Loading branches…</main>;
  if (status.error) return <main className="role-main" role="alert">Could not load Owner dashboard: {status.error}</main>;

  const selectedBranch = branches.find((item) => item.id === branch);
  return <div className="role-app">
    <RoleHeader panel="Owner Panel" userName={user.name} alerts={[]} onLogout={logout} />
    <div className="role-shell"><aside className={`role-sidebar ${menuOpen ? 'open' : ''}`}>{nav.map((group) => <section className="role-nav-group" key={group.group}><h2>{group.group}</h2>{group.items.map((item) => { const Icon = icons[item.icon] || LayoutDashboard; return <button className={`role-nav-item ${page === item.key ? 'active' : ''}`} key={item.key} onClick={() => { navigate(`/owner/${item.key}`); setMenuOpen(false); }}><Icon size={19} /><span>{item.label}</span></button>; })}</section>)}</aside>
      <main className="role-main"><button className="role-mobile-menu" onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? 'Close menu' : '☰ Menu'}</button><div className="role-context"><label>Viewing <select value={branch} onChange={(event) => setBranch(event.target.value)}><option value="all">All branches</option>{branches.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label></div><OwnerPages page={page} branch={selectedBranch?.name || 'All branches'} branchId={branch === 'all' ? undefined : branch} branches={branches} onBranchesChange={setBranches} /></main></div>
  </div>;
}
