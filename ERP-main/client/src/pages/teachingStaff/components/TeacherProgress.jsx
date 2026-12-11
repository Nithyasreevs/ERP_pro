import { useState } from 'react';
import RoleActionDialog from '../../../components/RoleActionDialog.jsx';
import RoleStatus, { getRoleStatusVariant } from '../../../components/RoleStatus.jsx';

const month = 'December 2026';
const practicalWeeks = [
  { week: 'Week 18', due: '12 Dec 2026', topics: [['Practical demonstration', 'Food Production · Alagappa · BSc Catering · Year 2', 'Done · photo attached'], ['Safety & standards', 'Food Production · Alagappa · BSc Catering · Year 2', 'Due · photo missing']] },
  { week: 'Week 19', due: '19 Dec 2026', topics: [['Applied practice', 'Food Production · Alagappa · BSc Catering · Year 2', 'Upcoming']] },
];
const assignments = [
  ['Food Production', 'Assignment: case study – Food Production. To be completed in the assignment notebook.', 'Students submit by 12 Dec 2026', 'Updated 10 Dec 2026'],
  ['F&B Service', 'No assignment planned yet.', 'Update it now to avoid an SOP fine.', 'Not updated'],
];
const months = [
  ['July 2026', 'Semester 1', 'Week 1 · Introduction & basics', 'Week 2 · Core concepts'],
  ['August 2026', 'Semester 1', 'Week 5 · Practical demonstration', 'Week 6 · Case studies'],
  ['September 2026', 'Semester 1', 'Week 9 · Mid-term revision', 'Week 10 · Advanced topics'],
  ['October 2026', 'Semester 1', 'Week 13 · Safety & standards', 'Week 14 · Applied practice'],
  ['November 2026', 'Semester 1', 'Week 17 · Model exam practice', 'Week 18 · Final revision'],
  ['December 2026', 'Semester 1', 'Week 19 · Introduction & basics', 'Week 20 · Core concepts'],
  ['January 2027', 'Semester 2', 'Week 1 · Practical demonstration', 'Week 2 · Case studies'],
  ['February 2027', 'Semester 2', 'Week 5 · Mid-term revision', 'Week 6 · Advanced topics'],
  ['March 2027', 'Semester 2', 'Week 9 · Safety & standards', 'Week 10 · Applied practice'],
  ['April 2027', 'Semester 2', 'Week 13 · Model exam practice', 'Week 14 · Final revision'],
];
const teacherPlans = [
  ['Food Production', 'Alagappa', 'BSc Catering', 2, 78],
  ['F&B Service', 'Lingaya', 'BSc Catering', 1, 72],
  ['Front Office', 'BEST', 'BSc Catering', 3, 84],
  ['Food Production', 'BSS', 'Diploma in Catering', 1, 66],
];

function ProgressBar({ value }) {
  const variant = getRoleStatusVariant(`${value}%`);
  return <div className="role-progress-track"><span className={`role-progress-${variant}`} style={{ width: `${value}%` }} /></div>;
}

export default function TeacherProgress({ page }) {
  const [openWeeks, setOpenWeeks] = useState({ 'Week 18': true, 'December 2026': true });
  const [notice, setNotice] = useState('');
  const [weeks, setWeeks] = useState(practicalWeeks);
  const [assignmentRows, setAssignmentRows] = useState(assignments);
  const [dialog, setDialog] = useState(null);
  const [syllabusFilters, setSyllabusFilters] = useState({ university: 'all', year: 'all', subject: 'all' });
  if (page === 'practicals') return <>
    <div className="role-page-heading"><div><h1>Practicals & assignments</h1><p>Showing Food Production only, week by week (Monday to Saturday). Open a week to see its details. Earlier and later months are in the Syllabus section.</p></div><button className="role-outline-button">December 2026</button></div>
    <div className="role-inline-alert">1 practical is past its due date and not updated with photo proof. <b>UPDATE</b></div>
    <div className="role-inline-alert warning">1 weekly assignment plan is not updated. See the remarks in the highlighted week. <b>REVIEW</b></div>
    <div className="role-stat-grid role-small-stat-grid"><article className="role-stat-card"><small>PRACTICALS THIS MONTH</small><b>3 / 4</b><span>Updated with photo proof</span></article><article className="role-stat-card"><small>THIS WEEK</small><b>1 / 2</b><span>Practicals updated</span></article><article className="role-stat-card"><small>OVERDUE</small><b>1</b><span>Past due date, not updated</span></article><article className="role-stat-card"><small>DONE WITHOUT PHOTO</small><b>0</b><span>Proof missing</span></article></div>
    <h2 className="role-section-heading">Practicals, {month}</h2>
    {weeks.map((entry, weekIndex) => <section className="role-content-card role-progress-card" key={entry.week}><button className="role-progress-toggle" onClick={() => setOpenWeeks((value) => ({ ...value, [entry.week]: !value[entry.week] }))}><b>{entry.week}</b><span>Deadline {entry.due} · every practical needs a photo as proof</span><span>{openWeeks[entry.week] ? '−' : '+'}</span></button>{openWeeks[entry.week] && entry.topics.map(([title, subject, status], topicIndex) => <div className="role-progress-row" key={title}><div><b>{title}</b><small>{subject}</small></div><RoleStatus value={status} /><button className="role-outline-button" onClick={() => setDialog({ kind: 'photo', weekIndex, topicIndex })}>Update with photo</button></div>)}</section>)}
    <h2 className="role-section-heading">Weekly assignments, {month}</h2><p className="role-page-note">Tell the system what assignment you are going to give each week. If a week is left blank, a warning shows in its remarks and in the SOP check.</p>
    {assignmentRows.map(([subject, details, deadline, status], assignmentIndex) => <section className="role-content-card role-progress-row" key={subject}><div><b>{subject}</b><small>{details}</small><small>{status === 'Not updated' ? deadline : `Remarks: ${deadline}`}</small></div><RoleStatus value={status} /><button className="role-outline-button" onClick={() => setDialog({ kind: 'assignment', assignmentIndex })}>{status === 'Not updated' ? 'Update plan' : 'Edit plan'}</button></section>)}
    {dialog?.kind === 'photo' && <RoleActionDialog title="Update photo proof" fields={[{ name: 'photo', label: 'Choose an image', type: 'file', accept: 'image/*', required: true }]} submitLabel="Attach photo" onClose={() => setDialog(null)} onSubmit={({ photo }) => {
      if (!(photo instanceof File) || !photo.type.startsWith('image/')) return 'Choose a valid image file.';
      if (photo.size > 10 * 1024 * 1024) return 'Image must be 10 MB or smaller.';
      setWeeks((current) => current.map((week, weekIndex) => weekIndex === dialog.weekIndex ? {
        ...week,
        topics: week.topics.map((topic, topicIndex) => topicIndex === dialog.topicIndex ? [topic[0], topic[1], `Done · photo attached (${photo.name})`] : topic),
      } : week));
      setNotice('Photo proof attached in this view. It is not uploaded to a server.');
    }} />}
    {dialog?.kind === 'assignment' && <RoleActionDialog title={`Assignment plan · ${assignmentRows[dialog.assignmentIndex][0]}`} fields={[
      { name: 'assignment', label: 'Assignment plan', type: 'textarea', required: true, value: assignmentRows[dialog.assignmentIndex][1].replace(/^Assignment:\s*/, '') },
      { name: 'due', label: 'Student submission date', type: 'date', required: true, value: '2026-12-12' },
    ]} submitLabel="Save plan" onClose={() => setDialog(null)} onSubmit={({ assignment, due }) => {
      if (!assignment.trim() || !due) return 'Enter an assignment plan and due date.';
      setAssignmentRows((current) => current.map((row, index) => index === dialog.assignmentIndex ? [row[0], `Assignment: ${assignment.trim()}`, `Students submit by ${due}`, `Updated ${due}`] : row));
      setNotice('Assignment plan saved in this view.');
    }} />}
    {notice && <div className="role-notice-box">{notice}</div>}
  </>;

  return <>
    <div className="role-page-heading"><div><h1>Syllabus</h1><p>Theory syllabus for your subjects only, by university, year and semester. Practicals are in Practicals & assignments. The academic year runs July to April. Weeks run Monday to Saturday, and each topic is due by the end of the following week. Topics tick themselves when you mark a theory class Done with a photo.</p></div></div>
    <div className="role-filter-tabs"><select aria-label="University" value={syllabusFilters.university} onChange={(event) => setSyllabusFilters((value) => ({ ...value, university: event.target.value }))}><option value="all">All universities</option>{[...new Set(teacherPlans.map((plan) => plan[1]))].map((uni) => <option key={uni}>{uni}</option>)}</select><select aria-label="Year" value={syllabusFilters.year} onChange={(event) => setSyllabusFilters((value) => ({ ...value, year: event.target.value }))}><option value="all">All years</option>{[1,2,3].map((item) => <option key={item} value={item}>Year {item}</option>)}</select><select aria-label="Subject" value={syllabusFilters.subject} onChange={(event) => setSyllabusFilters((value) => ({ ...value, subject: event.target.value }))}><option value="all">All subjects</option>{[...new Set(teacherPlans.map((plan) => plan[0]))].map((item) => <option key={item}>{item}</option>)}</select></div>
    {teacherPlans.filter(([name, uni, , year]) => (syllabusFilters.university === 'all' || uni === syllabusFilters.university) && (syllabusFilters.year === 'all' || String(year) === syllabusFilters.year) && (syllabusFilters.subject === 'all' || name === syllabusFilters.subject)).map(([name, uni, course, year, progress], planIndex) => <section className="role-content-card" key={`${name}-${uni}-${course}-${year}`}><div className="role-progress-heading"><div><h2>{name}</h2><span>{uni} · {course} · Year {year}</span></div><RoleStatus value="On schedule" /></div><ProgressBar value={progress} /><small>{Math.round(progress / 100 * 23)} of 23 theory topics completed so far</small>
      {['odd', 'even'].map((semester) => { const number = (year - 1) * 2 + (semester === 'odd' ? 1 : 2); const semesterName = semester === 'odd' ? `Semester ${number} · July – December` : `Semester ${number} · January – April`; const monthGroup = months.filter((item) => item[1] === (semester === 'odd' ? 'Semester 1' : 'Semester 2')); return <div key={semesterName}><h3>{semesterName}</h3><div className="role-month-grid">{monthGroup.map(([label, , first, second], monthIndex) => <details className="role-month-card" key={label} open={label === 'December 2026'}><summary><b>{label}</b><span>This month · {Math.max(0, Math.round(progress / 100 * 23) - monthIndex)} of 23 topics done</span></summary><div className="role-week-topic"><b>{first}</b><RoleStatus value={monthIndex % 2 === 0 ? 'Done · photo attached' : 'Due this week'} /></div><div className="role-week-topic"><b>{second}</b><RoleStatus value={monthIndex === 5 ? 'Due this week' : 'Done · photo attached'} /></div></details>)}</div></div>; })}
    </section>)}
    {notice && <div className="role-notice-box">{notice}</div>}
  </>;
}
