// Selects Owner page views and loads persisted staff and audit records.
import { useEffect, useState } from 'react';
import OwnerTable from './components/OwnerTable.jsx';
import OwnerOverview from './components/OwnerOverview.jsx';
import OwnerFieldView from './components/OwnerFieldView.jsx';
import OwnerSettings from './components/OwnerSettings.jsx';
import OwnerSop from './components/OwnerSop.jsx';
import OwnerBusinessPages from './components/OwnerBusinessPages.jsx';
import OwnerMetric from './components/OwnerMetric.jsx';
import RoleCalendar from '../../components/RoleCalendar.jsx';
import RoleActionDialog from '../../components/RoleActionDialog.jsx';
import OwnerSyllabus from './components/OwnerSyllabus.jsx';
import OwnerPracticals from './components/OwnerPracticals.jsx';
import { apiRequest } from '../../api/client.js';
import OwnerLiveOverview from './components/OwnerLiveOverview.jsx';

const demoBranches = [
  ['Vellore', '₹4,82,500', '₹32,400', '92%', '88%', '1 / 4', '68%', '2', '1', '3'],
  ['Branch B', '₹3,76,000', '₹48,200', '84%', '81%', '1 / 4', '74%', '4', '2', '2'],
  ['Branch C', '₹3,24,500', '₹21,600', '89%', '86%', '1 / 4', '61%', '1', '1', '2'],
  ['Branch D', '₹2,96,000', '₹56,800', '76%', '79%', '1 / 4', '91%', '5', '3', '4'],
];

const studentSpecs = [
  { course: 'BSc Catering', fee: 60000, years: 3, count: 4, universities: ['Alagappa', 'Lingaya', 'BEST'] },
  { course: 'Diploma in Catering', fee: 48000, years: 2, count: 5, universities: ['BSS'] },
  { course: 'Diploma in Medical Lab Technology', fee: 32000, years: 2, count: 5, universities: ['BSS'] },
  { course: 'Diploma in Health Care Assistant', fee: 32000, years: 2, count: 5, universities: ['BSS'] },
];
const demoNames = ['Arun Kumar', 'Divya Devi', 'Karthik Raj', 'Meena Selvam', 'Suresh Babu', 'Ravi Murugan', 'Anitha Nair', 'Gokul Krishnan', 'Priya Devi', 'Naveen Pillai', 'Lakshmi Raj', 'Vignesh Subramani'];
function seedStudentRows(branchNames) {
  let sequence = 0;
  return branchNames.flatMap((branchName, branchIndex) => studentSpecs.flatMap((spec, courseIndex) => Array.from({ length: spec.years * spec.count }, (_, i) => {
    const year = Math.floor(i / spec.count) + 1;
    const university = spec.universities[(i + branchIndex) % spec.universities.length];
    const paid = Math.round((spec.fee * [0.7, 0.45, 0.85, 0.6][(i + courseIndex + branchIndex) % 4]) / 100) * 100;
    const overdue = (sequence + branchIndex) % 7 === 0;
    const due = overdue ? Math.round((spec.fee - paid) / 500) * 500 : 0;
    const row = [`S${1000 + sequence + 1}`, `${demoNames[(sequence + branchIndex) % demoNames.length]} · 900000${String(1000 + sequence).padStart(4, '0')}`, `${spec.course} · Year ${year} · ${university} · ${branchName}`, `₹${paid.toLocaleString('en-IN')} of ₹${spec.fee.toLocaleString('en-IN')}`, due ? `Overdue ₹${due.toLocaleString('en-IN')}` : 'Up to date', 'Open'];
    sequence += 1;
    return row;
  })));
}
const leadStages = ['New', 'New', 'Follow-up', 'Follow-up', 'Visited', 'Admitted', 'Lost', 'Follow-up'];
const leadNames = ['Arun Kumar', 'Divya Devi', 'Karthik Raj', 'Meena Selvam', 'Suresh Babu', 'Ravi Murugan', 'Anitha Nair', 'Gokul Krishnan'];
const leadCourses = ['BSc Catering', 'Diploma in Catering', 'Diploma in Medical Lab Technology', 'Diploma in Health Care Assistant'];
const leadSources = ['Walk-in', 'Instagram', 'School visit', 'Referral', 'Newspaper', 'Google'];
function seedLeadRows(branchNames) {
  return branchNames.flatMap((branchName, branchIndex) => leadStages.map((status, i) => {
    const name = leadNames[(i + branchIndex) % leadNames.length];
    const owner = branchName === 'Vellore' ? 'Meena Selvam' : `Marketing staff · ${branchName}`;
    const next = ['Today', '12 Dec 2026', 'Today', '13 Dec 2026', '15 Dec 2026', '—', '—', 'Today'][i];
    return [`${name} · 900000${String(2000 + branchIndex * 8 + i).padStart(4, '0')} · ${leadSources[(i + branchIndex) % leadSources.length]}`, leadCourses[(i + branchIndex) % leadCourses.length], `${owner} · ${branchName}`, status, next, ['Admitted', 'Lost'].includes(status) ? '—' : 'Followed up'];
  }));
}
const branchStaff = {
  Vellore: [['Arun Natarajan', 'Branch Head · Management', 60000, 86], ['Divya Devi', 'Accountant · Accounts', 35000, 78], ['Karthik Iyer', 'Admin Officer · Admin', 28000, 82], ['Meena Selvam', 'Marketing Executive · Marketing', 26000, 79], ['Suresh Babu', 'Faculty · Hotel Management', 32000, 84], ['Priya Murugan', 'Faculty · Paramedical', 34000, 81], ['Vignesh Raj', 'Clinical Instructor · Paramedical', 30000, 76]],
  'Branch B': [['Lakshmi Pillai', 'Branch Head · Management', 60000, 83], ['Ramesh Krishnan', 'Accountant · Accounts', 35000, 80], ['Anitha Nair', 'Admin Officer · Admin', 28000, 77], ['Naveen Babu', 'Marketing Executive · Marketing', 26000, 75], ['Kavitha Kumar', 'Faculty · Hotel Management', 32000, 82], ['Prakash Natarajan', 'Faculty · Paramedical', 34000, 79], ['Sangeetha Devi', 'Clinical Instructor · Paramedical', 30000, 74]],
  'Branch C': [['Manoj Iyer', 'Branch Head · Management', 60000, 85], ['Revathi Selvam', 'Accountant · Accounts', 35000, 80], ['Gowtham Babu', 'Admin Officer · Admin', 28000, 78], ['Nithya Murugan', 'Marketing Executive · Marketing', 26000, 81], ['Balaji Raj', 'Faculty · Hotel Management', 32000, 86], ['Deepa Pillai', 'Faculty · Paramedical', 34000, 73], ['Harish Krishnan', 'Clinical Instructor · Paramedical', 30000, 70]],
  'Branch D': [['Janani Nair', 'Branch Head · Management', 60000, 82], ['Mohan Babu', 'Accountant · Accounts', 35000, 77], ['Swathi Kumar', 'Admin Officer · Admin', 28000, 79], ['Ajay Natarajan', 'Marketing Executive · Marketing', 26000, 76], ['Pooja Devi', 'Faculty · Hotel Management', 32000, 83], ['Sathish Iyer', 'Faculty · Paramedical', 34000, 72], ['Yamini Selvam', 'Clinical Instructor · Paramedical', 30000, 68]],
};
const staffRecords = demoBranches.flatMap(([branchName]) => branchStaff[branchName].map(([name, role, salary, kpi], index) => ({ name, role, branch: branchName, salary, kpi, fineCount: role.startsWith('Faculty') && index === 4 ? 1 : 0, joined: ['Aug 2024', 'Mar 2025', 'Apr 2025'][index % 3], phone: `900000${String(1000 + demoBranches.findIndex((row) => row[0] === branchName) * 7 + index).padStart(4, '0')}` })));
const peopleRows = () => staffRecords.map((staff) => [`${staff.name} · ${staff.phone}`, staff.role, staff.branch, staff.joined, `₹${staff.salary.toLocaleString('en-IN')}`, String(staff.kpi), String(staff.fineCount)]);

const pages = {
  calendar: ['Academic calendar', 'Academic classes and activities across the selected branches.', ['WHEN', 'CLASS', 'BRANCH', 'TYPE', 'STATUS'], [
    ['9:00 AM', 'Food Production · Stocks, sauces & kitchen operations', 'Vellore', 'Practical', 'Done · 28/30 present'],
    ['10:30 AM', 'Medical Laboratory Technology · Haematology', 'Branch B', 'Lecture', 'Done · 24/25 present'],
    ['1:30 PM', 'Front Office Operations', 'Branch D', 'Practical', 'Planned'],
  ]],
  syllabus: ['Syllabus progress', 'Teacher-wise theory syllabus progress by university and year.', ['SUBJECT', 'COURSE', 'BRANCH', 'PROGRESS', 'STATUS'], [
    ['Food Production', 'B.Sc. Catering · Year 2', 'Vellore', '78%', 'On track'], ['Haematology', 'DMLT · Year 2', 'Branch B', '62%', 'Needs update'], ['Front Office', 'Diploma Catering · Year 1', 'Branch D', '84%', 'On track'],
  ]],
  practicals: ['Practicals & exams', 'Practical and assignment progress for every teacher, plus exams and university work.', ['ITEM', 'BRANCH', 'DATE', 'PROGRESS', 'STATUS'], [
    ['Food Production practical', 'Vellore', '11 Dec 2026', '28 / 30', 'Completed'], ['Microbiology lab record', 'Branch B', '12 Dec 2026', '24 / 25', 'Scheduled'], ['University exam documents', 'Branch D', '15 Dec 2026', 'Pending', 'Pending docs'],
  ]],
  students: ['Students', 'Student records and fee status across all branches.', ['ID', 'STUDENT / PHONE', 'COURSE / YEAR / UNIVERSITY / BRANCH', 'COURSE FEE THIS YEAR', 'DUES', 'ACTION'], seedStudentRows(demoBranches.map((row) => row[0]))],
  idcards: ['Student ID cards', 'Requests and print status for student identity cards.', ['STUDENT', 'BRANCH', 'CARD STATUS', 'UPDATED'], [
    ['OSM24018 · Nivetha S', 'Vellore', 'Print requested', '11 Dec 2026'], ['OSM24027 · Arun Kumar', 'Branch B', 'Ready to issue', '10 Dec 2026'], ['OSM23042 · S. Fathima', 'Branch D', 'Photo pending', '9 Dec 2026'],
  ]],
  leads: ['Admissions pipeline', 'Enquiries from first contact to admission. Marking a lead Admitted creates the student record.', ['ENQUIRY', 'COURSE', 'OWNER', 'STATUS', 'NEXT FOLLOW-UP', 'ACTION'], seedLeadRows(demoBranches.map((row) => row[0]))],
  field: ['Field team (GPS)', 'Live positions of marketing staff and recent field visits.', ['STAFF', 'BRANCH', 'LATEST ACTIVITY', 'LOCATION', 'STATUS'], [
    ['Meena Selvam', 'Vellore', 'School visit · 10:15 AM', '9.18, 77.85', 'Live'], ['V. Ganesh', 'Branch B', 'Student enquiry · 11:40 AM', '9.45, 77.79', 'Recently active'], ['M. Revathi', 'Branch D', 'Follow-up visit · 12:05 PM', '9.92, 78.12', 'Recently active'],
  ]],
  finance: ['Fees collection', 'Verified payments, due balances and collections by branch.', ['BRANCH', 'COLLECTED THIS MONTH', 'OVERDUE FEES', 'VERIFIED PAYMENTS'], demoBranches.map((row) => [row[0], row[1], row[2], '12'])],
  expenses: ['Expenses', 'Branch expense submissions and approval status.', ['DATE', 'BRANCH', 'ITEM', 'CATEGORY', 'AMOUNT', 'STATUS'], [
    ['11 Dec 2026', 'Vellore', 'Kitchen equipment repair', 'Maintenance', '₹18,500', 'Pending'], ['10 Dec 2026', 'Branch B', 'Laboratory supplies', 'Academic', '₹24,800', 'Pending'], ['9 Dec 2026', 'Branch D', 'Transport fuel', 'Travel', '₹8,400', 'Approved'],
  ]],
  budget: ['Budget', 'Compare budgets with approved spending across branches.', ['CATEGORY', 'BRANCH', 'BUDGET', 'SPENT', 'USED'], [
    ['Teaching materials', 'Vellore', '₹1,20,000', '₹81,600', '68%'], ['Building maintenance', 'Branch B', '₹90,000', '₹66,600', '74%'], ['Marketing', 'Branch D', '₹75,000', '₹68,250', '91%'],
  ]],
  payroll: ['Payroll', 'Monthly payroll by branch, including incentives, PF and deductions.', ['BRANCH', 'STAFF', 'MONTHLY PAYROLL', 'STATUS'], [
  ['Vellore', '₹4,82,500', '₹32,400', '92%', '88%', '34 / 40', '68%', '2', '1', '3'],
  ]],
  kpi: ['KPI, increments & incentives', 'Live scores from classes, attendance, collections, admissions and tasks.', ['STAFF', 'BRANCH', 'KPI', 'SUGGESTED RAISE', 'INCENTIVE'], [
    ['R. Prakash', 'Vellore', '91 / 100', '8%', '₹4,000'], ['S. Meena', 'Branch D', '86 / 100', '6%', '₹2,500'], ['M. Kumar', 'Branch C', '77 / 100', '—', '—'],
  ]],
  sop: ['SOP & fines', 'Fine proposals, disputes and SOP rules checked by the system.', ['DATE', 'STAFF', 'BRANCH', 'REASON', 'AMOUNT', 'STATUS'], [
    ['8 Dec 2026', 'M. Kumar', 'Branch C', 'Class record update', '₹1,000', 'Pending review'], ['7 Dec 2026', 'S. Meena', 'Branch D', 'Late opening checklist', '₹500', 'Disputed'], ['5 Dec 2026', 'R. Prakash', 'Vellore', 'Equipment log', '₹750', 'Resolved'],
  ]],
  people: ['People & HR', 'Staff, roles, branches, salary and performance.', ['NAME / PHONE', 'ROLE / DEPARTMENT', 'BRANCH', 'JOINED', 'SALARY', 'KPI', 'FINES (90 DAYS)'], peopleRows()],
  tasks: ['To-do calendar', 'Assigned tasks, classes, follow-ups, exams and leave by staff member.', ['TASK', 'CATEGORY', 'BRANCH', 'DUE DATE', 'STATUS'], [
    ['Update December syllabus plan', 'Academic', 'Vellore', '11 Dec 2026', 'In progress'], ['Submit university exam list', 'Examinations', 'Branch B', '12 Dec 2026', 'Pending'], ['Renew fire safety licence', 'Compliance', 'Branch D', '29 Dec 2026', 'Urgent'],
  ]],
  leave: ['Leave', 'Staff requests and approved leave across your scope.', ['STAFF', 'BRANCH', 'DATES', 'REASON', 'STATUS'], [
    ['S. Meena', 'Branch D', '12–13 Dec 2026', 'Personal leave', 'Pending'], ['Meena Selvam', 'Vellore', '15 Dec 2026', 'Medical leave', 'Pending'], ['V. Ganesh', 'Branch B', '8 Dec 2026', 'Casual leave', 'Approved'],
  ]],
  requests: ['Needs & complaints', 'Requirements and complaints submitted by staff.', ['DATE', 'FROM', 'TYPE', 'SUBJECT', 'SENT TO', 'STATUS'], [
    ['11 Dec 2026', 'R. Prakash · Vellore', 'Need', 'Kitchen maintenance', 'Head office + branch head', 'Open'], ['10 Dec 2026', 'K. Selvam · Branch B', 'Need', 'Projector replacement', 'Head office', 'Open'], ['9 Dec 2026', 'S. Meena · Branch D', 'Complaint', 'Student counselling support', 'Head office + branch head', 'Seen'],
  ]],
  issues: ['Issues', 'Problems raised in a branch, how old they are and who owns them.', ['ISSUE', 'BRANCH', 'PRIORITY', 'OPEN FOR', 'STATUS'], [
    ['Fire safety licence renewal', 'Branch D', 'Urgent', '18 days', 'Open'], ['Kitchen maintenance', 'Vellore', 'High', '2 days overdue', 'Open'], ['Lab equipment service', 'Branch B', 'Medium', 'Due 16 Dec', 'In progress'],
  ]],
  messages: ['Messages', 'Queued automatic messages such as payment receipts, reminders and SOP notices.', ['WHEN', 'TYPE', 'TO', 'MESSAGE'], [
    ['11 Dec 2026 · 11:42 AM', 'Fee reminder', 'R. Sanjay', 'Course fee reminder for December'], ['11 Dec 2026 · 10:18 AM', 'Payment', 'Nivetha S', 'Fee payment received'], ['10 Dec 2026 · 4:35 PM', 'SOP notice', 'M. Kumar', 'Class record update notice'],
  ]],
  audit: ['Audit log', 'Who did what and when. Newest first.', ['WHEN', 'WHO', 'ACTION'], [
    ['11 Dec 2026 · 11:42 AM', 'R. Prakash', 'Expense submitted'], ['11 Dec 2026 · 10:18 AM', 'V. Anand', 'Student fee recorded'], ['10 Dec 2026 · 4:35 PM', 'S. Meena', 'Leave request updated'],
  ]],
  settings: ['Settings', 'Policies that drive approvals, fines, increments and incentives.', ['SETTING', 'VALUE'], [
    ['Branch head approval limit', '₹10,000'], ['Monthly fine cap per person', '5% of salary'], ['Increment tiers', 'KPI 80+ → 5% · KPI 90+ → 8%'], ['Incentive', 'KPI 80+ · per admission · monthly bonus'],
  ]],
};

export default function OwnerPages({ page, branch, branchId, branches: branchRecords = [], onBranchesChange = () => {} }) {
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');
  const [approvalFilter, setApprovalFilter] = useState('All waiting');
  const [studentRows, setStudentRows] = useState(() => seedStudentRows(demoBranches.map((row) => row[0])));
  const [expenses, setExpenses] = useState([
    ['11 Dec 2026', 'Vellore', 'Kitchen equipment repair', 'Maintenance', '₹18,500', 'R. Prakash', 'Pending'],
    ['10 Dec 2026', 'Branch B', 'Laboratory supplies', 'Academic', '₹24,800', 'K. Selvam', 'Pending'],
  ]);
  const [fines, setFines] = useState([
    ['8 Dec 2026', 'M. Kumar', 'Branch C', 'Class record update', '₹1,000', 'Pending review'],
    ['7 Dec 2026', 'S. Meena', 'Branch D', 'Late opening checklist', '₹500', 'Disputed'],
  ]);
  const [leaveRequests, setLeaveRequests] = useState([
    ['S. Meena', 'Branch D', '12–13 Dec 2026', 'Personal leave', 'Pending'],
    ['Meena Selvam', 'Vellore', '15 Dec 2026', 'Medical leave', 'Pending'],
  ]);
  const [increments, setIncrements] = useState([
    ['R. Prakash · Vellore', '91', '8%', '₹42,000 → ₹45,360', 'Pending'],
    ['S. Meena · Branch D', '86', '6%', '₹28,000 → ₹29,680', 'Pending'],
  ]);
  const [incentives, setIncentives] = useState([
    ['K. Selvam', 'Admissions target achieved', '₹4,000', 'Pending'],
    ['Meena Selvam', 'Student follow-up performance', '₹2,500', 'Pending'],
  ]);
  const [dialog, setDialog] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [liveRows, setLiveRows] = useState([]);
  const [liveState, setLiveState] = useState({ loading: false, error: '' });
  useEffect(() => {
    const endpoint = page === 'people' ? `/users${branchId ? `?branch=${encodeURIComponent(branchId)}` : ''}` : page === 'audit' ? `/audit-logs?limit=100${branchId ? `&branchId=${encodeURIComponent(branchId)}` : ''}` : null;
    if (!endpoint) return;
    setLiveState({ loading: true, error: '' });
    apiRequest(endpoint).then((data) => {
      const values = page === 'people' ? data.users.map((user) => [
        `${user.name} · ${user.phone || user.email}`, `${user.role}${user.department ? ` · ${user.department}` : ''}`,
        user.branch?.name || 'Head office', user.joinedOn ? new Date(user.joinedOn).toLocaleDateString() : '—',
        `₹${Math.round(Number(user.salaryPaise || 0) / 100).toLocaleString('en-IN')}`, '—', '—',
      ]) : data.logs.map((log) => [new Date(log.createdAt).toLocaleString(), log.user?.name || 'System', `${log.action} · ${log.entity}`]);
      setLiveRows(values); setLiveState({ loading: false, error: '' });
    }).catch((error) => setLiveState({ loading: false, error: error.message }));
  }, [page, branchId]);
  if (page === 'overview') {
    return <OwnerLiveOverview branchId={branchId} branch={branch} />;
  }
  const unconnectedPages = ['approvals', 'calendar', 'syllabus', 'practicals', 'students', 'idcards', 'leads', 'field', 'finance', 'expenses', 'budget', 'payroll', 'kpi', 'sop', 'tasks', 'leave', 'requests', 'issues', 'messages'];
  if (unconnectedPages.includes(page)) {
    const labels = { approvals: 'Approvals', calendar: 'Academic calendar', syllabus: 'Syllabus progress', practicals: 'Practicals & exams', students: 'Students', idcards: 'Student ID cards', leads: 'Admissions pipeline', field: 'Field team (GPS)', finance: 'Fees collection', expenses: 'Expenses', budget: 'Budget', payroll: 'Payroll', kpi: 'KPI, increments & incentives', sop: 'SOP & fines', tasks: 'To-do calendar', leave: 'Leave', requests: 'Needs & complaints', issues: 'Issues', messages: 'Messages' };
    return <section className="role-content-card"><h1>{labels[page]}</h1><p>This page is not connected to MySQL yet because the backend has no data model or API for it. The sample rows are hidden so they cannot be mistaken for live records.</p></section>;
  }
  if (page === 'approvals') {
    const branchExpenses = expenses.filter((row) => row[6] === 'Pending' && (branch === 'All branches' || row[1] === branch));
    const visibleExpenses = branchExpenses.filter((row) => approvalFilter === 'All waiting' || Number(row[4].replace(/[^0-9]/g, '')) > 10000);
    const visibleFines = fines.filter((row) => row[5] === 'Pending review' || row[5] === 'Disputed')
      .filter((row) => branch === 'All branches' || row[2] === branch);
    const visibleLeave = leaveRequests.filter((row) => row[4] === 'Pending')
      .filter((row) => branch === 'All branches' || row[1] === branch);
    const decide = (setter, index, status, statusIndex, message = `Decision saved: ${status}.`) => {
      setter((current) => current.map((row, rowIndex) => (
        rowIndex === index ? row.map((cell, cellIndex) => cellIndex === statusIndex ? status : cell) : row
      )));
      setNotice(message);
    };
    const approvalDialog = dialog?.kind === 'fineReview' ? (
      <RoleActionDialog
        title={`Review dispute · ${fines[dialog.index][1]}`}
        fields={[
          { name: 'decision', label: 'Decision', type: 'select', options: ['Uphold fine', 'Waive fine'] },
          { name: 'note', label: 'Review note', type: 'textarea', required: true },
        ]}
        submitLabel="Save decision"
        onClose={() => setDialog(null)}
        onSubmit={({ decision, note }) => {
          if (!note.trim()) return 'Enter a review note.';
          const next = decision === 'Waive fine' ? 'Waived' : 'Approved';
          decide(setFines, dialog.index, `${next} · ${note}`, 5);
          setNotice(`Dispute decision saved: ${next.toLowerCase()}.`);
        }}
      />
    ) : dialog?.kind === 'expenseReject' ? (
      <RoleActionDialog
        title="Reject expense"
        fields={[{ name: 'reason', label: 'Reason', type: 'textarea', required: true }]}
        submitLabel="Reject expense"
        onClose={() => setDialog(null)}
        onSubmit={({ reason }) => {
          if (!reason.trim()) return 'Enter a rejection reason.';
          decide(setExpenses, dialog.index, `Rejected · ${reason.trim()}`, 6, `Expense rejected. Reason: ${reason.trim()}`);
        }}
      />
    ) : null;
    return <>
      <div className="role-page-heading"><div><h1>Approvals</h1><p>Branch heads approve expenses up to ₹10,000 and fines in their branch. Anything above goes to the owner. Increments and incentives are approved only by the owner.</p></div></div>
      <div className="role-filter-tabs"><button className={approvalFilter === 'All waiting' ? 'selected' : ''} onClick={() => setApprovalFilter('All waiting')}>All waiting ({branchExpenses.length})</button><button className={approvalFilter === 'Needs owner only' ? 'selected' : ''} onClick={() => setApprovalFilter('Needs owner only')}>Needs owner only ({branchExpenses.filter((row) => Number(row[4].replace(/[^0-9]/g, '')) > 10000).length})</button></div>
      <section className="role-content-card"><h2>Expenses ({visibleExpenses.length})</h2><OwnerTable headings={['DATE', 'BRANCH', 'ITEM', 'CATEGORY', 'AMOUNT', 'RAISED BY', 'STATUS', 'ACTION']} rows={visibleExpenses.map((row) => [...row, <div className="role-page-actions" key={row[2]}><button className="role-outline-button role-button-success" onClick={() => decide(setExpenses, expenses.indexOf(row), 'Approved', 6, 'Expense approved.')}>Approve</button><button className="role-outline-button role-button-danger" onClick={() => setDialog({ kind: 'expenseReject', index: expenses.indexOf(row) })}>Reject</button></div>])} /></section>
      <section className="role-content-card"><h2>SOP fines</h2><OwnerTable headings={['DATE', 'STAFF', 'BRANCH', 'REASON', 'AMOUNT', 'STATUS', 'ACTION']} rows={visibleFines.map((row) => [...row, row[5] === 'Disputed' ? <button className="role-outline-button role-button-warning" key={row[1]} onClick={() => setDialog({ kind: 'fineReview', index: fines.indexOf(row) })}>Review dispute</button> : <div className="role-page-actions" key={row[1]}><button className="role-outline-button role-button-success" onClick={() => decide(setFines, fines.indexOf(row), 'Approved', 5, 'Fine approved.')}>Approve</button><button className="role-outline-button role-button-success" onClick={() => decide(setFines, fines.indexOf(row), 'Waived', 5, 'Fine waived.')}>Waive</button></div>])} /></section>
      <section className="role-content-card"><h2>Leave requests</h2><OwnerTable headings={['STAFF', 'BRANCH', 'DATES', 'REASON', 'STATUS', 'ACTION']} rows={visibleLeave.map((row) => [...row, <div className="role-page-actions" key={row[0]}><button className="role-outline-button role-button-success" onClick={() => decide(setLeaveRequests, leaveRequests.indexOf(row), 'Approved', 4, 'Leave request approved.')}>Approve</button><button className="role-outline-button role-button-danger" onClick={() => decide(setLeaveRequests, leaveRequests.indexOf(row), 'Rejected', 4, 'Leave request rejected.')}>Reject</button></div>])} /></section>
      <section className="role-content-card"><h2>Increment suggestions · 2026</h2><OwnerTable headings={['STAFF', 'KPI', 'RAISE', 'SALARY', 'STATUS', 'ACTION']} rows={increments.filter((row) => branch === 'All branches' || row[0].includes(branch)).map((row) => [...row, row[4] === 'Pending' ? <div className="role-page-actions" key={row[0]}><button className="role-outline-button role-button-success" onClick={() => decide(setIncrements, increments.indexOf(row), 'Approved', 4, 'Increment approved.')}>Approve</button><button className="role-outline-button role-button-warning" onClick={() => decide(setIncrements, increments.indexOf(row), 'Held', 4, 'Increment held.')}>Hold</button></div> : row[4]])} /></section>
      <section className="role-content-card"><h2>Incentive suggestions, this month</h2><OwnerTable headings={['STAFF', 'BASIS', 'INCENTIVE', 'STATUS', 'ACTION']} rows={incentives.map((row) => [...row, row[3] === 'Pending' ? <div className="role-page-actions" key={row[0]}><button className="role-outline-button role-button-success" onClick={() => decide(setIncentives, incentives.indexOf(row), 'Approved', 3, 'Incentive approved.')}>Approve</button><button className="role-outline-button role-button-info" onClick={() => decide(setIncentives, incentives.indexOf(row), 'Skipped', 3, 'Incentive skipped.')}>Skip</button></div> : row[3]])} /></section>
      {approvalDialog}
      {notice && <div className="role-notice-box">{notice}</div>}
    </>;
  }
  if (page === 'calendar') return <RoleCalendar title="Academic calendar" description="Classes and tasks across your branches. Select a day to review what is scheduled and what happened." events={[
    { date: '2026-12-11', time: '9:00 AM', title: 'Food Production · Stocks, sauces & kitchen operations · Vellore', category: 'Classes', status: 'Done · 28/30 present', staff: 'Suresh Babu' },
    { date: '2026-12-11', time: '10:30 AM', title: 'Medical Laboratory Technology · Haematology · Branch B', category: 'Classes', status: 'Done · 24/25 present', staff: 'Kavitha Kumar' },
    { date: '2026-12-11', time: '1:30 PM', title: 'Front Office Operations · Branch D', category: 'Classes', status: 'Planned', staff: 'Janani Nair' },
  ]} people={['Arun Natarajan', 'Suresh Babu', 'Priya Murugan', 'Vignesh Raj', 'Lakshmi Pillai', 'Kavitha Kumar', 'Prakash Natarajan', 'Sangeetha Devi', 'Manoj Iyer', 'Revathi Selvam', 'Gowtham Babu', 'Balaji Raj', 'Janani Nair', 'Pooja Devi', 'Sathish Iyer', 'Yamini Selvam']} />;
  if (page === 'tasks') return <RoleCalendar title="To-do calendar" description="One calendar per person: assigned tasks, classes, follow-ups, exams and leave." events={[
    { date: '2026-12-11', time: '9:00 AM', title: 'Food Production · Stocks, sauces & kitchen operations', category: 'Classes', status: 'Done', staff: 'Suresh Babu' },
    { date: '2026-12-11', time: '10:00 AM', title: 'Collect student documents', category: 'Administrative tasks', status: 'Due today', staff: 'Karthik Iyer' },
    { date: '2026-12-11', time: '11:00 AM', title: 'Visit a feeder school with pamphlets', category: 'Marketing tasks', status: 'Pending', staff: 'Meena Selvam' },
    { date: '2026-12-12', time: '10:00 AM', title: 'Submit university exam list', category: 'Academic tasks', status: 'Pending', staff: 'Sangeetha Devi' },
    { date: '2026-12-15', time: '9:00 AM', title: 'Review university checklist', category: 'Administrative tasks', status: 'Urgent', staff: 'Arun Natarajan' },
  ]} people={['Arun Natarajan', 'Divya Devi', 'Karthik Iyer', 'Meena Selvam', 'Suresh Babu', 'Priya Murugan', 'Vignesh Raj', 'Lakshmi Pillai', 'Ramesh Krishnan', 'Anitha Nair', 'Naveen Babu', 'Kavitha Kumar', 'Prakash Natarajan', 'Sangeetha Devi', 'Manoj Iyer', 'Revathi Selvam', 'Gowtham Babu', 'Nithya Murugan', 'Balaji Raj', 'Deepa Pillai', 'Harish Krishnan', 'Janani Nair', 'Mohan Babu', 'Swathi Kumar', 'Ajay Natarajan', 'Pooja Devi', 'Sathish Iyer', 'Yamini Selvam']} defaultPerson="Arun Natarajan" />;
  if (page === 'syllabus') return <OwnerSyllabus branch={branch} />;
  if (page === 'practicals') return <OwnerPracticals branch={branch} />;
  if (['finance', 'budget', 'payroll', 'kpi'].includes(page)) return <OwnerBusinessPages page={page} branch={branch} staffRecords={staffRecords} />;
  const [title, description, headings, dataRows] = pages[page] || pages.overview;
  const sourceRows = page === 'people' || page === 'audit' ? liveRows : page === 'students' ? studentRows : dataRows;
  const filteredRows = sourceRows.filter((row) => row.join(' ').toLowerCase().includes(query.toLowerCase()) && (branch === 'All branches' || row.join(' ').includes(branch)));
  const pageDescription = page === 'students' ? `${filteredRows.length} students in view.` : description;
  const admitFields = [
    { name: 'name', label: 'Full name', required: true },
    { name: 'phone', label: 'Phone (10 digits)', type: 'tel', required: true, pattern: '[0-9]{10}' },
    { name: 'course', label: 'Course', type: 'select', options: studentSpecs.map((item) => item.course) },
    { name: 'year', label: 'Year', type: 'select', options: ['1', '2', '3'] },
    ...(branch === 'All branches' ? [{ name: 'branch', label: 'Branch', type: 'select', options: demoBranches.map((row) => row[0]) }] : []),
  ];
  const openStudentFields = selectedStudent ? [
    { name: 'id', label: 'Student ID', value: selectedStudent[0], readOnly: true },
    { name: 'name', label: 'Student', value: selectedStudent[1], readOnly: true },
    { name: 'course', label: 'Course / year / university / branch', value: selectedStudent[2], readOnly: true },
    { name: 'fee', label: 'Course fee this year', value: selectedStudent[3], readOnly: true },
    { name: 'dues', label: 'Dues', value: selectedStudent[4], readOnly: true },
  ] : [];
  if (page === 'settings') return <OwnerSettings onNotice={setNotice} branches={branchRecords} onBranchesChange={onBranchesChange} />;
  return <>
    <div className="role-page-heading"><div><h1>{title}</h1><p>{pageDescription}</p></div><div className="role-page-actions">{page === 'students' && <button className="role-action-button" onClick={() => setDialog({ kind: 'admitStudent' })}>Admit a student</button>}{['leave', 'requests'].includes(page) && <button className="role-action-button" onClick={() => setNotice('This action is displayed as a UI preview.')}>{page === 'leave' ? 'Request leave' : 'New need / complaint'}</button>}{page !== 'settings' && <button className="role-outline-button" onClick={() => setNotice('Excel export is shown as a UI preview.')}>⬇ Excel</button>}</div></div>
    {page === 'leads' && <div className="role-stat-grid role-small-stat-grid">{['New', 'Follow-up', 'Visited', 'Admitted', 'Lost'].map((stage) => <OwnerMetric key={stage} icon={stage[0]} label={stage.toUpperCase()} value={filteredRows.filter((row) => row[3] === stage).length} detail="Enquiries" />)}</div>}
    {page === 'field' ? <OwnerFieldView branch={branch} /> : page === 'sop' ? <OwnerSop /> : <section className="role-content-card"><div className="role-table-toolbar"><label><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={page === 'students' ? 'Search name, phone, ID' : 'Search records'} /></label><span>{filteredRows.length} records</span></div>{liveState.loading ? <p aria-live="polite">Loading {page === 'people' ? 'staff' : 'audit logs'}…</p> : liveState.error ? <p role="alert">Could not load data: {liveState.error}</p> : <OwnerTable headings={headings} rows={filteredRows} />}</section>}
    {dialog?.kind === 'admitStudent' && <RoleActionDialog title="Admit a student" fields={admitFields} submitLabel="Admit" onClose={() => setDialog(null)} onSubmit={({ name, phone, course, year, branch: selectedBranch }) => {
      if (!name.trim()) return 'Enter the student name.';
      if (!/^\d{10}$/.test(phone)) return 'Phone must be 10 digits.';
      const courseSpec = studentSpecs.find((item) => item.course === course);
      if (Number(year) > courseSpec.years) return `${course} only supports up to Year ${courseSpec.years}.`;
      const branchName = branch === 'All branches' ? selectedBranch : branch;
      const nextId = Math.max(1000, ...studentRows.map((row) => Number(row[0].slice(1)))) + 1;
      const newStudent = [`S${nextId}`, `${name.trim()} · ${phone}`, `${course} · Year ${year} · ${courseSpec.universities[0]} · ${branchName}`, `₹0 of ₹${courseSpec.fee.toLocaleString('en-IN')}`, 'Up to date', 'Open'];
      setStudentRows((current) => [newStudent, ...current]);
      setNotice(`Student ${name} admitted in this session.`);
    }} />}
    {selectedStudent && <RoleActionDialog title="Student details" fields={openStudentFields} submitLabel="Close" showCancel={false} onClose={() => setSelectedStudent(null)} onSubmit={() => {}} />}
    {notice && <div className="role-notice-box">{notice}</div>}
  </>;
}
