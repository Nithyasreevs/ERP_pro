import { useState } from 'react';
import TeacherTable from './TeacherTable.jsx';
import TeacherMetric from './TeacherMetric.jsx';

export default function TeacherOverview({ campus }) {
  const [checkedIn, setCheckedIn] = useState(false);
  const [notice, setNotice] = useState('');
  return <>
    <div className="role-welcome"><div><span>My day</span><h1>Hello, Suresh Babu</h1><p>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' })}</p></div><button className="role-action-button" onClick={() => { setCheckedIn((value) => !value); setNotice(checkedIn ? 'Checked out for today.' : 'Checked in for today.'); }}>{checkedIn ? 'CHECK OUT' : 'CHECK IN FOR TODAY'}</button></div>
    <button className="role-inline-alert" onClick={() => setNotice('Open Timetable & tasks to update earlier classes still marked Planned.')}>Earlier classes still show “Planned”. Update them within 24 hours to avoid an SOP fine. <b>FIX</b></button>
    <button className="role-inline-alert warning" onClick={() => setNotice('Open Practicals & assignments to update this month’s weekly assignment plan.')}>Weekly assignment plans need updating this month. <b>UPDATE</b></button>
    <div className="role-stat-grid"><TeacherMetric icon="☆" title="KPI SCORE" value="84" note="out of 100 · Open KPI & incentive for the breakdown" tone="gold" /><TeacherMetric icon="▦" title="CLASSES TODAY" value="2 / 3" note="Done so far" /><TeacherMetric icon="☷" title="TASKS TO BE DONE" value="2" note="Due today or overdue" tone="red" /><TeacherMetric icon="▤" title="PRACTICALS THIS WEEK" value="3 / 4" note="Updated with photo proof" tone="green" /></div>
    <section className="role-content-card"><h2>Today’s classes</h2><TeacherTable headings={['DATE', 'BATCH', 'TYPE', 'STATUS', 'PHOTO']} rows={[
      ['11 Dec 2026 · 9:00 AM', 'Food Production · Stocks, sauces & kitchen operations · Year 2', 'Practical', 'Done · 28/30 present', 'Photo attached'], ['11 Dec 2026 · 11:00 AM', 'F&B Service · Table laying · Year 1', 'Theory', 'Planned · Done / Not done / Reschedule', '—'], ['11 Dec 2026 · 2:00 PM', 'Food Production · Mother sauces · Year 2', 'Practical', 'Planned · Done / Not done / Reschedule', '—'],
    ]} /></section>
    <section className="role-content-card"><h2>Due soon</h2><TeacherTable headings={['TASK', 'DATE', 'STATUS', 'PHOTO', 'ACTION']} rows={[
      ['Submit weekly practical assignment plan · Academic', '11 Dec 2026', 'Pending', 'No proof', 'Mark done'], ['Update student attendance register · Administrative', '12 Dec 2026', 'Due soon', '—', 'Mark done'], ['Prepare model exam questions · Academic', '15 Dec 2026', 'Upcoming', '—', 'Mark done'],
    ]} /></section>
    {notice && <div className="role-notice-box">{notice}</div>}
  </>;
}
