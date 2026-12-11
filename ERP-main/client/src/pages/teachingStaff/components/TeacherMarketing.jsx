import { useState } from 'react';
import TeacherMetric from './TeacherMetric.jsx';
import TeacherTable from './TeacherTable.jsx';
import RoleActionDialog from '../../../components/RoleActionDialog.jsx';
import { getRoleStatusVariant } from '../../../components/RoleStatus.jsx';

const schools = [
  ['Government Higher Secondary School', 'Katpadi'],
  ["St. Mary's Matriculation School", 'Gandhi Nagar'],
  ['Sri Ramakrishna Vidyalaya', 'Sathuvachari'],
  ['Muslim Higher Secondary School', 'Bagayam'],
  ['CSI Higher Secondary School', 'Arcot'],
  ['Bharathi Matriculation School', 'Ranipet'],
  ['Vivekananda Vidyalaya', 'Gudiyatham'],
  ['Lakshmi Girls Higher Secondary School', 'Ambur'],
  ['Adhiparasakthi Matriculation School', 'Vaniyambadi'],
  ['Kamarajar Boys Higher Secondary School', 'Walajapet'],
];
const firstNames = ['Arun', 'Karthik', 'Vignesh', 'Suresh', 'Dinesh', 'Manikandan', 'Prakash', 'Gowtham', 'Naveen', 'Harish', 'Priya', 'Divya', 'Kavitha', 'Lakshmi', 'Meena', 'Nandhini'];
const lastNames = ['Kumar', 'Raj', 'Murugan', 'Selvam', 'Krishnan', 'Babu', 'Natarajan', 'Subramani', 'Sekar', 'Devi', 'Mohan', 'Pillai'];
const educations = ['10th', '11th', '12th', '12th passed out', 'Diploma'];
const courses = ['BSc Catering', 'Diploma in Catering', 'Diploma in Medical Lab Technology', 'Diploma in Health Care Assistant'];

function makeStudents() {
  return schools.flatMap(([school, area], schoolIndex) => Array.from({ length: 96 + (schoolIndex % 5) * 3 }, (_, i) => ({
    id: `${schoolIndex}-${i}`,
    school,
    area: i % 4 === 0 ? schools[(schoolIndex + 3) % schools.length][1] : area,
    name: `${firstNames[(i + schoolIndex) % firstNames.length]} ${lastNames[(i * 3 + schoolIndex) % lastNames.length]}`,
    phone: `9${String(100000000 + schoolIndex * 10000 + i).slice(0, 9)}`,
    education: educations[(i + schoolIndex) % educations.length],
    course: courses[(i + schoolIndex) % courses.length],
  })));
}
const visits = [
  ['9 Dec 2026', 'Katpadi', '14 students met · 18 km', 'Application · Branch enquiry visit · Not interested', 'Logged'],
  ['4 Dec 2026', 'Gandhi Nagar', '9 students met · 26 km', 'Admission done · Branch enquiry visit', 'Logged'],
];

export default function TeacherMarketing({ tab, onTab }) {
  const [query, setQuery] = useState('');
  const [remarkFilter, setRemarkFilter] = useState('all');
  const [students, setStudents] = useState(() => makeStudents());
  const [fieldVisits, setFieldVisits] = useState(visits);
  const [dialog, setDialog] = useState(null);
  const matched = (student) => {
    const textMatches = `${student.name} ${student.phone} ${student.area}`.toLowerCase().includes(query.toLowerCase());
    const remarkMatches = remarkFilter === 'all'
      || (remarkFilter === 'none' && !student.remark)
      || student.remark === remarkFilter;
    return textMatches && remarkMatches;
  };
  const updateStudent = (id, update) => setStudents((current) => current.map((student) => (
    student.id === id ? { ...student, ...update } : student
  )));
  const visitFields = [
    { name: 'area', label: 'Area visited', required: true },
    { name: 'studentsMet', label: 'Students met', type: 'number', min: 0, required: true, value: '0' },
    { name: 'details', label: 'Details collected from', type: 'number', min: 0, required: true, value: '0' },
    { name: 'distance', label: 'Distance covered (km)', type: 'number', min: 0, step: 0.1, required: true, value: '0' },
    { name: 'purpose', label: 'Purpose / outcome', type: 'select', options: ['School visit', 'Student counselling', 'Education fair', 'Parent meeting'] },
  ];
  const tabs = <div className="role-filter-tabs"><button className={tab === 'Tele calling' ? 'selected' : ''} onClick={() => onTab('Tele calling')}>Tele calling</button><button className={tab === 'Field visit' ? 'selected' : ''} onClick={() => onTab('Field visit')}>Field visit</button></div>;
  if (tab === 'Field visit') return <>
    <div className="role-page-heading"><div><h1>Marketing</h1><p>Record your field visits: the area you visited, the students you met, what you collected and the distance you covered.</p></div><button className="role-action-button" onClick={() => setDialog({ kind: 'visit' })}>Add field visit</button></div>
    <div className="role-kpi-summary"><div><strong>2</strong><small>of 5 admissions</small></div><section><small>Your admission target, December 2026</small><h2>3 more admissions needed this month</h2><p>Students marked Interested in tele calling become enquiries here.</p></section></div>
    {tabs}
    <div className="role-stat-grid"><TeacherMetric icon="⌖" title="VISITS THIS MONTH" value={fieldVisits.length} note="Field visits" /><TeacherMetric icon="♙" title="STUDENTS MET" value={fieldVisits.reduce((sum, row) => sum + Number(row[2].match(/^\d+/)?.[0] || 0), 0)} note="Recorded in visits" tone="green" /><TeacherMetric icon="↗" title="KM COVERED" value={`${fieldVisits.reduce((sum, row) => sum + Number(row[2].match(/· ([\d.]+) km/)?.[1] || 0), 0)} km`} note="This month" tone="gold" /><TeacherMetric icon="▤" title="TOTAL VISITS" value={fieldVisits.length} note="Recorded" tone="red" /></div>
    <section className="role-content-card"><TeacherTable headings={['DATE', 'AREA', 'STUDENTS / DISTANCE', 'PURPOSE / OUTCOME', 'STATUS']} rows={fieldVisits} /></section>
    {dialog?.kind === 'visit' && <RoleActionDialog title="Add field visit" fields={visitFields} submitLabel="Save visit" onClose={() => setDialog(null)} onSubmit={({ area, studentsMet, details, distance, purpose }) => {
      const count = Number(studentsMet);
      const detailCount = Number(details);
      const km = Number(distance);
      if (!area.trim()) return 'Enter the area visited.';
      if (![count, detailCount, km].every((value) => Number.isFinite(value) && value >= 0)) return 'Enter non-negative values for students, details and distance.';
      const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      setFieldVisits((current) => [[date, area.trim(), `${count} students met · ${km} km`, `${detailCount} students · ${purpose}`, 'Logged'], ...current]);
    }} />}
  </>;

  const called = students.filter((student) => student.calls > 0).length;
  const interested = students.filter((student) => student.remark === 'Interested').length;
  const callAgain = students.filter((student) => student.remark === 'Call again').length;
  const studentFields = [
    { name: 'school', label: 'School', type: 'select', options: schools.map(([school]) => school) },
    { name: 'name', label: 'Student name', required: true },
    { name: 'phone', label: 'Phone (10 digits)', type: 'tel', pattern: '[0-9]{10}', required: true },
    { name: 'area', label: 'Area' },
    { name: 'education', label: 'Education', type: 'select', options: educations },
    { name: 'course', label: 'Course interested', type: 'select', options: courses },
  ];
  return <>
    <div className="role-page-heading"><div><h1>Marketing</h1><p>Call the students of your schools, note what they said after every call, and add new students you meet.</p></div><button className="role-action-button" onClick={() => setDialog({ kind: 'student' })}>Add student</button></div>
    <div className="role-kpi-summary"><div><strong>2</strong><small>of 5 admissions</small></div><section><small>Your admission target, December 2026</small><h2>3 more admissions needed this month</h2><p>Students marked Interested in tele calling become enquiries here.</p><div className="role-kpi-chip-row"><span>Total target <b>5</b></span><span>Achieved <b>2</b></span><span>Enquiries this month <b>6</b></span><span>Applications pending <b>4</b></span></div></section></div>
    {tabs}
    <div className="role-stat-grid"><TeacherMetric icon="♙" title="STUDENTS TO CALL" value={students.length.toLocaleString('en-IN')} note={`${schools.length} schools`} /><TeacherMetric icon="✓" title="CALLED" value={called} note={`of ${students.length.toLocaleString('en-IN')}`} tone="green" /><TeacherMetric icon="☆" title="INTERESTED" value={interested} note="students" tone="gold" /><TeacherMetric icon="↻" title="CALL AGAIN" value={callAgain} note="students" tone="red" /></div>
    <section className="role-content-card"><div className="role-table-toolbar"><select value={remarkFilter} onChange={(event) => setRemarkFilter(event.target.value)} aria-label="Filter by remark"><option value="all">All students</option><option value="none">Not remarked yet</option><option>Interested</option><option>Not interested</option><option>Call again</option><option>Other reason</option></select><label><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, phone, area" /></label><span>Open a school to see its students.</span></div>
      {schools.map(([school, area]) => {
        const schoolStudents = students.filter((student) => student.school === school);
        const group = schoolStudents.filter(matched);
        const total = schoolStudents.length;
        const schoolCalled = schoolStudents.filter((student) => student.calls > 0).length;
        const schoolInterested = schoolStudents.filter((student) => student.remark === 'Interested').length;
        return <details className="role-school-group" key={school}><summary><b>{school}</b><span>{area}</span><i>{total} students</i><i>Called {schoolCalled}/{total}</i><i>{schoolInterested} interested</i></summary><div className="role-school-table"><TeacherTable headings={['NAME', 'EDUCATION', 'AREA', 'COURSE INTERESTED', 'CALL', 'REMARK AFTER THE CALL']} rows={group.map((student) => { const remark = student.remark || 'Not remarked'; const remarkVariant = getRoleStatusVariant(remark, 'remark'); return [student.name, student.education, student.area, student.course, <a key={student.id} href={`tel:${student.phone}`} onClick={() => updateStudent(student.id, { calls: (student.calls || 0) + 1 })}>{student.phone}</a>, <select key={`${student.id}-remark`} className={`role-status-select role-status-select-${remarkVariant || 'info'}`} aria-label={`Remark for ${student.name}`} value={student.remark || ''} onChange={(event) => updateStudent(student.id, { remark: event.target.value })}><option value="">Not remarked</option>{['Interested', 'Not interested', 'Call again', 'Other reason'].map((option) => <option key={option}>{option}</option>)}</select>]; })} /></div></details>;
      })}
    </section>
    {dialog?.kind === 'student' && <RoleActionDialog title="Add a student to call" fields={studentFields} submitLabel="Add student" onClose={() => setDialog(null)} onSubmit={({ school, name, phone, area: studentArea, education, course }) => {
      if (!name.trim()) return 'Enter the student name.';
      if (!/^\d{10}$/.test(phone)) return 'Phone must be 10 digits.';
      setStudents((current) => [{ id: `added-${Date.now()}`, school, area: studentArea.trim() || schools.find((item) => item[0] === school)?.[1] || '', name: name.trim(), phone, education, course, calls: 0, remark: '' }, ...current]);
    }} />}
  </>;
}
