import { useMemo, useState } from 'react';
import OwnerMetric from './OwnerMetric.jsx';
import OwnerTable from './OwnerTable.jsx';
import RoleStatus, { getRoleStatusVariant } from '../../../components/RoleStatus.jsx';

const teachers = [
  ['Suresh Babu', 'Vellore', 'Hotel Management', 'Food Production'], ['Priya Murugan', 'Vellore', 'Paramedical', 'Radiographic Positioning'], ['Vignesh Raj', 'Vellore', 'Paramedical', 'IV Therapy'],
  ['Kavitha Kumar', 'Branch B', 'Hotel Management', 'Food Production'], ['Prakash Natarajan', 'Branch B', 'Paramedical', 'Radiographic Positioning'], ['Sangeetha Devi', 'Branch B', 'Paramedical', 'IV Therapy'],
  ['Revathi Selvam', 'Branch C', 'Hotel Management', 'Food Production'], ['Gowtham Babu', 'Branch C', 'Paramedical', 'Radiographic Positioning'], ['Balaji Raj', 'Branch C', 'Paramedical', 'IV Therapy'],
  ['Pooja Devi', 'Branch D', 'Hotel Management', 'Food Production'], ['Sathish Iyer', 'Branch D', 'Paramedical', 'Radiographic Positioning'], ['Yamini Selvam', 'Branch D', 'Paramedical', 'IV Therapy'],
];
const exams = [
  ['University exam form submission', 'Vellore · University', '14 Dec 2026', 'Pending docs', 'Karthik Iyer'],
  ['Internal assessment – Term 2', 'Branch B · Internal', '19 Dec 2026', 'Upcoming', 'Anitha Nair'],
  ['University practical exam', 'Branch C · Practical', '5 Jan 2027', 'Upcoming', 'Gowtham Babu'],
  ['Affiliation renewal documents', 'Branch D · University', '21 Dec 2026', 'Pending docs', 'Swathi Kumar'],
];
const periodOptions = ['Day', 'Week', 'Month', 'Semester', 'Year'];

export default function OwnerPracticals({ branch }) {
  const [period, setPeriod] = useState('Month');
  const [month, setMonth] = useState('December 2026');
  const [teacher, setTeacher] = useState('All teachers');
  const visibleTeachers = useMemo(() => teachers.filter((row) => branch === 'All branches' || row[1] === branch), [branch]);
  const names = visibleTeachers.filter((row) => teacher === 'All teachers' || row[0] === teacher);
  const topics = names.map(([name, location, department, subject], index) => ({
    teacher: name, location, department, subject,
    done: index % 3 === 0 ? 2 : 1,
    total: 2,
    overdue: index % 4 === 0 ? 1 : 0,
    photo: index % 3 === 0 ? 2 : 1,
  }));
  const done = topics.reduce((sum, item) => sum + item.done, 0);
  const total = topics.reduce((sum, item) => sum + item.total, 0);
  const overdue = topics.reduce((sum, item) => sum + item.overdue, 0);
  const photos = topics.reduce((sum, item) => sum + item.photo, 0);
  const periodText = period === 'Month' ? month : period === 'Semester' ? 'Odd semesters (July – December)' : period === 'Year' ? 'Academic year 2026–27' : period === 'Week' ? 'Week of 7–12 December 2026' : 'Friday, 11 December 2026';

  return <>
    <div className="role-page-heading"><div><h1>Practicals & exams</h1><p>Practical and assignment progress for every teacher. Choose a period, then open a teacher to see each topic and its photo proof.</p></div><button className="role-outline-button">Add exam / university task</button></div>
    <section className="role-content-card"><div className="role-practical-controls"><select aria-label="Period" value={period} onChange={(event) => setPeriod(event.target.value)}>{periodOptions.map((item) => <option key={item}>{item}</option>)}</select>{period === 'Month' && <select aria-label="Month" value={month} onChange={(event) => setMonth(event.target.value)}>{['July 2026','August 2026','September 2026','October 2026','November 2026','December 2026','January 2027','February 2027','March 2027','April 2027'].map((item) => <option key={item}>{item}</option>)}</select>}{['Day', 'Week'].includes(period) && <input type="date" defaultValue="2026-12-11" aria-label="Choose a date" />}<b>{periodText}</b><select aria-label="Teacher" value={visibleTeachers.some((row) => row[0] === teacher) || teacher === 'All teachers' ? teacher : 'All teachers'} onChange={(event) => setTeacher(event.target.value)}><option>All teachers</option>{visibleTeachers.map(([name, location]) => <option key={name} value={name}>{name} · {location}</option>)}</select></div><p className="role-page-note">Practical progress for the selected period: <RoleStatus value={`Done ${done}/${total}`} variant={getRoleStatusVariant(`${done}/${total}`)} /> · <RoleStatus value={`${overdue} overdue`} variant={overdue ? 'danger' : 'success'} /> · <RoleStatus value={`${photos}/${total} photo proof`} variant={getRoleStatusVariant(`${photos}/${total}`)} /></p>
      <div className="role-practical-teachers">{topics.map((item) => <details className="role-school-group" key={item.teacher}><summary><b>{item.teacher}</b><span>{item.location} · {item.department}</span><RoleStatus value={`Done ${item.done}/${item.total}`} variant={getRoleStatusVariant(`${item.done}/${item.total}`)} /><RoleStatus value={item.overdue ? `${item.overdue} overdue` : 'No overdue'} /><RoleStatus value={`Photo ${item.photo}/${item.total}`} variant={getRoleStatusVariant(`${item.photo}/${item.total}`)} /></summary><div className="role-school-table"><OwnerTable headings={['TOPIC', 'SUBJECT / UNIVERSITY / YEAR', 'WEEK', 'DUE', 'COMPLETION', 'PHOTO']} rows={[
        [`${item.subject} · Practical demonstration`, `${item.department} · ${item.subject === 'Food Production' ? 'Alagappa · Year 2' : 'BSS · Year 1'}`, '7 Dec 2026', '12 Dec 2026', 'Done · 10 Dec 2026', 'Photo attached'],
        [`${item.subject} · Safety & standards`, `${item.department} · ${item.subject === 'Food Production' ? 'Alagappa · Year 2' : 'BSS · Year 1'}`, '7 Dec 2026', '12 Dec 2026', item.overdue ? 'Overdue · photo missing' : 'Upcoming', item.overdue ? 'Not uploaded' : 'Not uploaded'],
      ]} /></div></details>)}</div>
    </section>
    <section className="role-content-card"><h2>Assignment</h2><p>Same period: {periodText} · weekly assignment plans, completion status and photo proof.</p><OwnerTable headings={['TEACHER', 'SUBJECT', 'ASSIGNMENT', 'STUDENTS SUBMIT BY', 'COMPLETION', 'PHOTO']} rows={topics.map((item, index) => [item.teacher, item.subject, `Assignment: ${['short answer questions', 'case study', 'lab record write-up', 'diagram practice'][index % 4]} – ${item.subject}`, '12 Dec 2026', index % 4 === 0 ? 'Not updated' : 'Updated 10 Dec 2026', index % 4 === 0 ? 'No photo' : 'Photo attached'])} /></section>
    <section className="role-content-card"><h2>Exams & university work</h2><div className="role-stat-grid role-small-stat-grid"><OwnerMetric icon="◷" label="UPCOMING" value="2" detail="exams and tasks" color="gold" /><OwnerMetric icon="!" label="PENDING DOCS" value="2" detail="university paperwork" color="red" /><OwnerMetric icon="✓" label="SUBMITTED" value="0" detail="this period" color="green" /><OwnerMetric icon="▣" label="COMPLETED" value="0" detail="this period" /></div><OwnerTable headings={['ITEM', 'BRANCH · TYPE', 'DATE', 'STATUS', 'IN CHARGE']} rows={exams.filter((row) => branch === 'All branches' || row[1].startsWith(branch))} /></section>
  </>;
}
