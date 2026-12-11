import { Link } from 'react-router-dom';
import OwnerTable from './OwnerTable.jsx';
import OwnerMetric from './OwnerMetric.jsx';
import RoleStatus from '../../../components/RoleStatus.jsx';

const weeklyCollections = [48, 62, 55, 73, 67, 86, 76, 96].map((amount, index) => ({
  week: `W${index + 1}`,
  amount: amount * 1000,
}));
const maxWeeklyCollection = Math.max(...weeklyCollections.map((item) => item.amount));

export default function OwnerOverview({ branch, rows }) {
  const moneyTotal = (column) => rows.reduce((sum, row) => sum + Number(row[column].replace(/[^0-9]/g, '')), 0);
  const admissions = rows.reduce((sum, row) => sum + Number(row[5].split('/')[0].trim()), 0);
  const target = rows.length * 4;
  const enquiries = rows.length * 8;
  const waiting = rows.reduce((sum, row) => sum + Number(row[9]), 0);
  const classes = [
    ['9:00 AM', 'Food Production · Stocks, sauces & kitchen operations', 'Vellore', 'Practical', 'Done · 28/30 present'],
    ['10:30 AM', 'Medical Laboratory Technology · Haematology', 'Branch B', 'Lecture', 'Done · 24/25 present'],
    ['1:30 PM', 'Front Office Operations', 'Branch D', 'Practical', 'Planned'],
  ];
  const doneClasses = classes.filter((row) => row[4].startsWith('Done')).length;
  return <>
    <div className="role-welcome"><div><span>Hello, Boss</span><h1>Owner overview</h1><p>Everything that needs your attention, across {rows.length > 1 ? 'all branches' : branch}. Colour shows where to look first.</p></div></div>
    <div className="role-stat-grid"><OwnerMetric icon="₹" label="Collected this month" value={`₹${moneyTotal(1).toLocaleString('en-IN')}`} detail={`Today: ₹${Math.round(48500 / Math.max(rows.length, 1)).toLocaleString('en-IN')}`} color="green" /><OwnerMetric icon="▣" label="Overdue fees" value={`₹${moneyTotal(2).toLocaleString('en-IN')}`} detail={`${rows.length * 6} students`} color="blue" /><OwnerMetric icon="♙" label="Admissions this month" value={`${admissions} of ${target} target`} detail={`${enquiries} new enquiries`} color="gold" /><OwnerMetric icon="☑" label="Waiting for your approval" value={waiting} detail="expenses, fines and leave" color="red" /></div>
    <section className="role-content-card"><h2>Branch pulse</h2><OwnerTable headings={['BRANCH', 'COLLECTED (MONTH)', 'OVERDUE FEES', 'CLASS DELIVERY', 'ATTENDANCE', 'ADMISSIONS', 'BUDGET USED', 'PRACTICALS LATE', 'OPEN ISSUES', 'APPROVALS WAITING']} rows={rows} /></section>
    <div className="role-content-grid"><section className="role-content-card"><h2>Alerts</h2><p><RoleStatus value="URGENT" /> Vellore: students have overdue fees.</p><p><RoleStatus value="URGENT" /> Branch B: earlier collections need to be matched with bank deposits.</p><p><RoleStatus value="UPDATE" /> Past classes need a status update.</p><p><RoleStatus value="UPDATE" /> Items are waiting for approval.</p></section><section className="role-content-card"><h2>Fee collections, last 8 weeks</h2><div className="role-collection-bars" role="list" aria-label="Weekly fee collections">{weeklyCollections.map(({ week, amount }) => <div className="role-collection-column" role="listitem" aria-label={`${week}: ₹${amount.toLocaleString('en-IN')}`} key={week}><div className="role-collection-chart"><span className="role-collection-bar" style={{ height: `${amount / maxWeeklyCollection * 100}%` }}><b className="role-collection-value">₹{Math.round(amount / 1000)}k</b></span></div><span className="role-collection-week">{week}</span></div>)}</div></section></div>
    <section className="role-content-card"><div className="role-progress-heading"><div><h2>Today’s classes</h2><span>{classes.length} scheduled · {doneClasses} done · 0 not done · {classes.length - doneClasses} not marked yet</span></div><Link className="role-outline-button" to="/owner/calendar">Open academic calendar</Link></div><div className="role-progress-track"><span style={{ width: `${doneClasses / classes.length * 100}%` }} /></div></section>
  </>;
}
