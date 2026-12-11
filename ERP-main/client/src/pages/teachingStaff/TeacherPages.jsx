import { useState } from 'react';
import TeacherTable from './components/TeacherTable.jsx';
import TeacherOverview from './components/TeacherOverview.jsx';
import TeacherProgress from './components/TeacherProgress.jsx';
import TeacherMarketing from './components/TeacherMarketing.jsx';
import RoleCalendar from '../../components/RoleCalendar.jsx';
import RoleStatus from '../../components/RoleStatus.jsx';

const campus = 'Vellore';
const content = {
  calendar: ['Timetable & tasks', 'Your classes and the tasks assigned to you by your branch head.', ['WHEN', 'CLASS / TASK', 'TYPE', 'STATUS'], [
    ['9:00 AM', 'Food Production · Stocks, sauces & soups', 'Practical', 'Done'], ['11:00 AM', 'F&B Service · Table laying', 'Theory', 'Planned'], ['2:00 PM', 'Submit weekly assignment plan', 'Academic task', 'Due today'],
  ]],
  practicals: ['Practicals & assignments', 'Weekly practical topics need photo proof. Keep each weekly assignment plan updated.', ['PRACTICAL / ASSIGNMENT', 'SUBJECT', 'DUE', 'STATUS', 'PHOTO PROOF'], [
    ['Knife skills & cuts', 'Food Production · Year 2', '11 Dec 2026', 'Done', 'Photo attached'], ['Mother sauces', 'Food Production · Year 2', '12 Dec 2026', 'Pending', 'Update with photo'], ['Weekly assignment plan', 'F&B Service · Year 1', '12 Dec 2026', 'Not updated', 'Plan required'],
  ]],
  syllabus: ['Syllabus', 'Theory topics for your subjects by university, year and semester. Practicals are under Practicals & assignments.', ['THEORY TOPIC', 'SUBJECT', 'WEEK', 'DUE', 'STATUS'], [
    ['Stocks, soups & sauces', 'Food Production · Year 2', 'Week 18', '12 Dec 2026', 'Done'], ['Meat, poultry & fish cookery', 'Food Production · Year 2', 'Week 18', '12 Dec 2026', 'Pending'], ['Methods of cooking', 'Food Production · Year 2', 'Week 17', '5 Dec 2026', 'Overdue'],
  ]],
  leave: ['Leave', 'Request leave in advance. Your branch head approves it.', ['DATES', 'TYPE', 'REASON', 'STATUS'], [['18 Dec 2026', 'Casual (paid)', 'Personal appointment', 'Approved'], ['22 Dec 2026', 'Loss of pay', 'Family commitment', 'Pending']] ],
  requests: ['Needs & complaints', 'Raise a need or complaint for head office, or head office and your branch head.', ['DATE', 'TYPE', 'SUBJECT', 'SENT TO', 'STATUS', 'REPLY'], [['9 Dec 2026', 'Need', 'Replace damaged practical gloves', 'Head office + branch head', 'Seen', 'Purchase request noted.'], ['7 Dec 2026', 'Complaint', 'Classroom projector issue', 'Head office', 'Open', '']] ],
  sop: ['Fines', 'If a fine is a mistake, dispute it within the dispute window.', ['DATE', 'REASON', 'FINE', 'STATUS'], [['8 Dec 2026', 'Weekly assignment plan not updated', '₹500', 'Under review']] ],
  salary: ['My salary', 'Indicative pay for the month after PF, fines and loss of pay. The accountant issues the final payslip.', ['PAY COMPONENT', 'AMOUNT'], [['Basic salary', '₹28,000'], ['Approved incentive', '₹2,500'], ['Gross', '₹30,500'], ['PF deduction', '−₹1,800'], ['Fines', '—'], ['Loss of pay', '—'], ['Net pay (indicative)', '₹28,700']] ],
};

export default function TeacherPages({ page }) {
  const [tab, setTab] = useState('Tele calling');
  const [notice, setNotice] = useState('');
  if (page === 'overview') return <TeacherOverview campus={campus} />;
  if (page === 'practicals' || page === 'syllabus') return <TeacherProgress page={page} />;
  if (page === 'marketing') return <><TeacherMarketing tab={tab} onTab={setTab} />{notice && <div className="role-notice-box">{notice}</div>}</>;
  if (page === 'calendar') return <RoleCalendar title="Timetable & tasks" description="Your classes and the tasks assigned to you by your branch head, in Academic, Administrative and Marketing categories." events={[
    { date: '2026-12-11', time: '9:00 AM', title: 'Food Production · Stocks, sauces & soups', category: 'Classes', status: 'Done' },
    { date: '2026-12-11', time: '11:00 AM', title: 'F&B Service · Table laying', category: 'Classes', status: 'Planned' },
    { date: '2026-12-11', time: '2:00 PM', title: 'Submit weekly assignment plan', category: 'Academic tasks', status: 'Due today' },
    { date: '2026-12-12', time: '10:00 AM', title: 'Mother sauces practical · photo proof', category: 'Academic tasks', status: 'Upcoming' },
  ]} />;

  const [title, subtitle, headings, rows] = content[page] || content.calendar;
  return <>
    <div className="role-page-heading"><div><h1>{title}</h1><p>{subtitle}</p></div>
      {['calendar', 'leave', 'requests'].includes(page) && <button className="role-action-button" onClick={() => setNotice('This action is shown as a UI preview.')}>{page === 'leave' ? 'Request leave' : page === 'requests' ? 'New need / complaint' : 'Today'}</button>}
    </div>
    {page === 'calendar' && <div className="role-month-toolbar"><button>‹ Prev</button><b>December 2026</b><button>Next ›</button></div>}
    {page === 'kpi' && <><div className="role-kpi-summary"><div><strong>84</strong><small>out of 100</small></div><section><small>Your performance this month</small><h2>Excellent · <RoleStatus value="On track" /></h2><p>Strongest area: class delivery. Focus on syllabus progress to gain the most points.</p><div className="role-kpi-chip-row"><span>Incentive this month <b>₹2,500</b></span><span>Suggested raise <b>—</b></span></div></section></div><section className="role-content-card"><h2>KPI breakdown</h2><TeacherTable headings={['PERFORMANCE AREA', 'SCORE', 'WEIGHT', 'POINTS EARNED']} rows={[
      ['Practicals & assignments on schedule', '82%', '20', '16.4'], ['Syllabus completed on time', '78%', '25', '19.5'], ['Your attendance (30 days)', '96%', '15', '14.4'], ['Student attendance in your classes', '88%', '15', '13.2'], ['Administrative work completed', '90%', '15', '13.5'], ['Marketing tasks completed', '70%', '10', '7.0'],
    ]} /></section></>}
    {page !== 'kpi' && <section className="role-content-card"><div className="role-table-toolbar"><label><span>⌕</span><input placeholder="Search records" /></label>{page === 'calendar' && <select><option>Everything</option><option>Classes only</option><option>Academic tasks</option><option>Administrative tasks</option><option>Marketing tasks</option></select>}</div><TeacherTable headings={headings} rows={rows} /></section>}
    {page === 'salary' && <p className="role-page-note">Loss of pay is calculated using the working days in a month. Paid leave allowed: 12 days a year. Fines under review or disputed are not deducted yet.</p>}
    {notice && <div className="role-notice-box">{notice}</div>}
  </>;
}
