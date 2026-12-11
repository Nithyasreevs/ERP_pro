import { useMemo, useState } from 'react';
import RoleStatus, { getRoleStatusVariant } from '../../../components/RoleStatus.jsx';

const teachers = [
  { name: 'Suresh Babu', branch: 'Vellore', plans: [['Food Production', 'Alagappa', 'BSc Catering', 2], ['F&B Service', 'Lingaya', 'BSc Catering', 1], ['Front Office', 'BEST', 'BSc Catering', 3], ['Food Production', 'BSS', 'Diploma in Catering', 1]] },
  { name: 'Priya Murugan', branch: 'Vellore', plans: [['Anatomy', 'BSS', 'Diploma in Medical Lab Technology', 1], ['Physiology', 'BSS', 'Diploma in Medical Lab Technology', 2], ['Clinical Biochemistry', 'BSS', 'Diploma in Health Care Assistant', 1], ['Anatomy', 'BSS', 'Diploma in Health Care Assistant', 2]] },
  { name: 'Vignesh Raj', branch: 'Vellore', plans: [['IV Therapy', 'BSS', 'Diploma in Medical Lab Technology', 1], ['Patient Care', 'BSS', 'Diploma in Medical Lab Technology', 2], ['Radiographic Positioning', 'BSS', 'Diploma in Health Care Assistant', 1], ['IV Therapy', 'BSS', 'Diploma in Health Care Assistant', 2]] },
  { name: 'Kavitha Kumar', branch: 'Branch B', plans: [['Food Production', 'Alagappa', 'BSc Catering', 2], ['F&B Service', 'Lingaya', 'BSc Catering', 1], ['Front Office', 'BEST', 'BSc Catering', 3], ['Food Production', 'BSS', 'Diploma in Catering', 1]] },
  { name: 'Prakash Natarajan', branch: 'Branch B', plans: [['Anatomy', 'BSS', 'Diploma in Medical Lab Technology', 1], ['Physiology', 'BSS', 'Diploma in Medical Lab Technology', 2], ['Clinical Biochemistry', 'BSS', 'Diploma in Health Care Assistant', 1], ['Anatomy', 'BSS', 'Diploma in Health Care Assistant', 2]] },
  { name: 'Sangeetha Devi', branch: 'Branch B', plans: [['IV Therapy', 'BSS', 'Diploma in Medical Lab Technology', 1], ['Patient Care', 'BSS', 'Diploma in Medical Lab Technology', 2], ['Radiographic Positioning', 'BSS', 'Diploma in Health Care Assistant', 1], ['IV Therapy', 'BSS', 'Diploma in Health Care Assistant', 2]] },
  { name: 'Revathi Selvam', branch: 'Branch C', plans: [['Food Production', 'Alagappa', 'BSc Catering', 2], ['F&B Service', 'Lingaya', 'BSc Catering', 1], ['Front Office', 'BEST', 'BSc Catering', 3], ['Food Production', 'BSS', 'Diploma in Catering', 1]] },
  { name: 'Gowtham Babu', branch: 'Branch C', plans: [['Anatomy', 'BSS', 'Diploma in Medical Lab Technology', 1], ['Physiology', 'BSS', 'Diploma in Medical Lab Technology', 2], ['Clinical Biochemistry', 'BSS', 'Diploma in Health Care Assistant', 1], ['Anatomy', 'BSS', 'Diploma in Health Care Assistant', 2]] },
  { name: 'Balaji Raj', branch: 'Branch C', plans: [['IV Therapy', 'BSS', 'Diploma in Medical Lab Technology', 1], ['Patient Care', 'BSS', 'Diploma in Medical Lab Technology', 2], ['Radiographic Positioning', 'BSS', 'Diploma in Health Care Assistant', 1], ['IV Therapy', 'BSS', 'Diploma in Health Care Assistant', 2]] },
  { name: 'Pooja Devi', branch: 'Branch D', plans: [['Food Production', 'Alagappa', 'BSc Catering', 2], ['F&B Service', 'Lingaya', 'BSc Catering', 1], ['Front Office', 'BEST', 'BSc Catering', 3], ['Food Production', 'BSS', 'Diploma in Catering', 1]] },
  { name: 'Sathish Iyer', branch: 'Branch D', plans: [['Anatomy', 'BSS', 'Diploma in Medical Lab Technology', 1], ['Physiology', 'BSS', 'Diploma in Medical Lab Technology', 2], ['Clinical Biochemistry', 'BSS', 'Diploma in Health Care Assistant', 1], ['Anatomy', 'BSS', 'Diploma in Health Care Assistant', 2]] },
  { name: 'Yamini Selvam', branch: 'Branch D', plans: [['IV Therapy', 'BSS', 'Diploma in Medical Lab Technology', 1], ['Patient Care', 'BSS', 'Diploma in Medical Lab Technology', 2], ['Radiographic Positioning', 'BSS', 'Diploma in Health Care Assistant', 1], ['IV Therapy', 'BSS', 'Diploma in Health Care Assistant', 2]] },
];
const periods = [['July 2026', 'Odd semester'], ['August 2026', 'Odd semester'], ['September 2026', 'Odd semester'], ['October 2026', 'Odd semester'], ['November 2026', 'Odd semester'], ['December 2026', 'Odd semester'], ['January 2027', 'Even semester'], ['February 2027', 'Even semester'], ['March 2027', 'Even semester'], ['April 2027', 'Even semester']];
const topics = ['Introduction & basics', 'Core concepts', 'Practical demonstration', 'Case studies', 'Mid-term revision', 'Advanced topics', 'Safety & standards', 'Applied practice', 'Model exam practice', 'Final revision'];

export default function OwnerSyllabus({ branch }) {
  const [teacherName, setTeacherName] = useState('Suresh Babu');
  const [university, setUniversity] = useState('all');
  const [year, setYear] = useState('all');
  const [subject, setSubject] = useState('all');
  const visibleTeachers = useMemo(() => teachers.filter((teacher) => branch === 'All branches' || teacher.branch === branch), [branch]);
  const teacher = visibleTeachers.find((item) => item.name === teacherName) || visibleTeachers[0];
  const plans = teacher?.plans || [];
  const universities = [...new Set(plans.map((plan) => plan[1]))];
  const subjects = [...new Set(plans.map((plan) => plan[0]))];
  const filtered = plans.filter((plan) => (university === 'all' || plan[1] === university) && (year === 'all' || String(plan[3]) === year) && (subject === 'all' || plan[0] === subject));

  return <>
    <div className="role-page-heading"><div><h1>Syllabus progress</h1><p>Teacher-wise theory syllabus progress by university and year. Practicals are shown under Practicals & exams.</p></div><div className="role-page-actions"><select aria-label="Teacher" value={teacher?.name || ''} onChange={(event) => { setTeacherName(event.target.value); setUniversity('all'); setYear('all'); setSubject('all'); }}>{visibleTeachers.map((item) => <option key={item.name} value={item.name}>{item.name} · {item.branch}</option>)}</select><select aria-label="University" value={universities.includes(university) || university === 'all' ? university : 'all'} onChange={(event) => setUniversity(event.target.value)}><option value="all">All universities</option>{universities.map((item) => <option key={item}>{item}</option>)}</select><select aria-label="Year" value={year} onChange={(event) => setYear(event.target.value)}><option value="all">All years</option>{[1,2,3].map((item) => <option key={item} value={item}>Year {item}</option>)}</select><select aria-label="Subject" value={subjects.includes(subject) || subject === 'all' ? subject : 'all'} onChange={(event) => setSubject(event.target.value)}><option value="all">All subjects</option>{subjects.map((item) => <option key={item}>{item}</option>)}</select></div></div>
    {filtered.map(([name, uni, course, planYear], index) => <section className="role-content-card" key={`${name}-${uni}-${course}-${planYear}`}>
      <div className="role-progress-heading"><div><h2>{name}</h2><span>{teacher.name} · {teacher.branch} · {uni} · {course} · Year {planYear}</span></div><RoleStatus value="On schedule" /></div>
      <div className="role-progress-track"><span className={`role-progress-${getRoleStatusVariant(`${72 + (index * 7) % 22}%`)}`} style={{ width: `${72 + (index * 7) % 22}%` }} /></div><small>{18 + index} of {23 + index} theory topics completed so far</small>
      {['Odd semester', 'Even semester'].map((semester, semesterIndex) => <div key={semester}><h3>{`Semester ${(planYear - 1) * 2 + semesterIndex + 1}`} <small>{semesterIndex === 0 ? '· July – December' : '· January – April'}</small></h3><div className="role-month-grid">{periods.filter((period) => period[1] === semester).map(([label], monthIndex) => <details className="role-month-card" key={label} open={label === 'December 2026'}><summary><b>{label}</b><span>{monthIndex + 4} weeks · {18 + index} of {23 + index} theory topics done</span></summary>{topics.slice(monthIndex % 5, monthIndex % 5 + 2).map((topicName, topicIndex) => <div className="role-week-topic" key={topicName}><b>Week {monthIndex * 4 + topicIndex + 1} · {topicName}</b><RoleStatus value={topicIndex === 0 ? 'Done · photo attached' : 'Due this week'} /></div>)}</details>)}</div></div>)}
    </section>)}
    {!filtered.length && <section className="role-content-card"><p className="role-page-note">No syllabus for this filter.</p></section>}
  </>;
}
