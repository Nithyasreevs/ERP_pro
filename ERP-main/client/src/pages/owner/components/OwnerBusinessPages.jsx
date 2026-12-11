import { useState } from 'react';
import OwnerTable from './OwnerTable.jsx';
import OwnerMetric from './OwnerMetric.jsx';
import RoleActionDialog from '../../../components/RoleActionDialog.jsx';

const branches = ['Vellore', 'Branch B', 'Branch C', 'Branch D'];
const categories = ['Salary', 'Refreshment', 'Transport', 'Maintenance', 'Practical', 'Marketing', 'Phone bill', 'Electric bill', 'Purchase', 'Others'];
const budgetByBranch = { Salary: 257250, Refreshment: 6000, Transport: 8000, Maintenance: 12000, Practical: 30000, Marketing: 25000, 'Phone bill': 4000, 'Electric bill': 14000, Purchase: 15000, Others: 8000 };
const payments = [
  ['S1001', 'Arun Natarajan', 'BSc Catering · Year 1 · Alagappa', 'Vellore', 'Course fee', '₹10,000', '₹42,000', '₹18,000', '11 Dec 2026', 'Verified'],
  ['S1043', 'Gokul Krishnan', 'BSc Catering · Year 1 · Alagappa', 'Branch B', 'Exam fee', '₹2,500', '₹18,000', '₹4,500', '10 Dec 2026', 'Overdue'],
  ['S1135', 'Karthik Raj', 'BSc Catering · Year 3 · BEST', 'Branch D', 'Course fee', '₹12,000', '₹36,000', '₹8,000', '9 Dec 2026', 'Overdue'],
  ['S1001', 'Arun Natarajan', 'BSc Catering · Year 1 · Alagappa', 'Vellore', 'Application fee', '₹1,000', '₹1,000', '₹0', '11 Dec 2026', 'Verified'],
  ['S1001', 'Arun Natarajan', 'BSc Catering · Year 1 · Alagappa', 'Vellore', 'Kit fee', '₹6,000', '₹6,000', '₹0', '10 Dec 2026', 'Verified'],
  ['S1002', 'Divya Devi', 'BSc Catering · Year 1 · Lingaya', 'Vellore', 'Exam fee', '₹2,500', '₹5,000', '₹2,500', '10 Dec 2026', 'Overdue'],
  ['S1135', 'Karthik Raj', 'BSc Catering · Year 3 · BEST', 'Branch D', 'Convocation fee', '₹5,000', '₹5,000', '₹0', '9 Dec 2026', 'Verified'],
  ['S1135', 'Karthik Raj', 'BSc Catering · Year 3 · BEST', 'Branch D', 'Project fee', '₹2,500', '₹2,500', '₹2,500', '8 Dec 2026', 'Pending'],
];
export default function OwnerBusinessPages({ page, branch, staffRecords = [] }) {
  const [feeTab, setFeeTab] = useState('Course fees');
  const [query, setQuery] = useState('');
  const [feeCourse, setFeeCourse] = useState('All courses');
  const [semester, setSemester] = useState('Current semester');
  const [overdueOnly, setOverdueOnly] = useState(false);
  const [customBudgets, setCustomBudgets] = useState({});
  const [budgetDialogOpen, setBudgetDialogOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const feeTabs = ['Course fees', 'Exam fees', 'Application fees', 'Kit fees', 'Convocation fees', 'Project fees', 'All payments'];
  const currentStaff = staffRecords.filter((staff) => branch === 'All branches' || staff.branch === branch);
  const payrollRows = currentStaff.map((staff) => {
    const incentive = staff.role.includes('Marketing') ? 1000 : staff.kpi >= 90 ? Math.round(staff.salary * 0.1) : staff.kpi >= 80 ? Math.round(staff.salary * 0.05) : 0;
    const pf = Math.min(staff.salary, 15000) * 0.12;
    const fine = staff.fineCount * 100;
    const net = staff.salary + incentive - pf - fine;
    const money = (value) => `₹${Math.round(value).toLocaleString('en-IN')}`;
    return [`${staff.name} · ${staff.role.split(' · ')[0]}`, staff.branch, money(staff.salary), incentive ? money(incentive) : '—', money(pf), fine ? money(fine) : '—', '—', money(net)];
  });
  const kpiRows = currentStaff.map((staff) => {
    const raise = staff.kpi >= 85 ? 10 : staff.kpi >= 70 ? 7 : staff.kpi >= 55 ? 4 : 0;
    const incentive = staff.role.includes('Marketing') ? 1000 : staff.kpi >= 90 ? Math.round(staff.salary * 0.1) : staff.kpi >= 80 ? Math.round(staff.salary * 0.05) : 0;
    const money = (value) => `₹${Math.round(value).toLocaleString('en-IN')}`;
    return [`${staff.name} · ${staff.role.split(' · ')[0]} · ${staff.branch}`, String(staff.kpi), raise ? `${raise}% → ${money(staff.salary * (1 + raise / 100))}` : '—', incentive ? money(incentive) : '—', 'Owner decision'];
  });
  const kpiAverage = currentStaff.length ? Math.round(currentStaff.reduce((sum, staff) => sum + staff.kpi, 0) / currentStaff.length) : 0;
  const topStaff = [...currentStaff].sort((a, b) => b.kpi - a.kpi)[0];
  const belowTarget = currentStaff.filter((staff) => staff.kpi < 60).length;
  const totalIncentive = currentStaff.reduce((sum, staff) => sum + (staff.role.includes('Marketing') ? 1000 : staff.kpi >= 90 ? Math.round(staff.salary * 0.1) : staff.kpi >= 80 ? Math.round(staff.salary * 0.05) : 0), 0);
  if (page === 'finance') {
    const visible = payments.filter((row) => (feeTab === 'All payments' || row[4] === feeTab.replace(/s$/, '')) && (feeCourse === 'All courses' || row[2].startsWith(feeCourse)) && (!overdueOnly || row[9] === 'Overdue') && row.join(' ').toLowerCase().includes(query.toLowerCase()) && (branch === 'All branches' || row[3] === branch));
    const groups = visible.reduce((result, row) => { const key = `${row[2].split(' · ')[0]}|${row[3]}`; (result[key] ||= []).push(row); return result; }, {});
    const amount = (value) => Number(String(value).replace(/[^0-9]/g, ''));
    return <>
      <div className="role-page-heading"><div><h1>Fees collection</h1><p>Everything about fees in one place: who has paid, who has not, and who has crossed a due date. Only verified payments are counted.</p></div></div>
      <div className="role-stat-grid"><OwnerMetric icon="₹" label="Collected today" value="₹48,500" detail="Verified payments" color="green" /><OwnerMetric icon="!" label="Overdue" value="₹1,59,000" detail="63 students" color="red" /><OwnerMetric icon="◷" label="Awaiting verification" value="12" detail="₹74,500" color="gold" /></div>
      <div className="role-filter-tabs role-fee-tabs">{feeTabs.map((tab) => <button key={tab} className={feeTab === tab ? 'selected' : ''} onClick={() => setFeeTab(tab)}>{tab}</button>)}</div>
      <section className="role-content-card"><h2>{feeTab} <small>{semester} · Year 1, 2 and 3 students, each in their own semester</small></h2><p className="role-page-note">Students with overdue balances have crossed the due date. Open a student to review every payment, bill and bill photo.</p><div className="role-table-toolbar"><label><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, ID or phone" /></label><select value={semester} onChange={(event) => setSemester(event.target.value)}>{['Current semester', 'All semesters', 'Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'].map((item) => <option key={item}>{item}</option>)}</select><select value={feeCourse} onChange={(event) => setFeeCourse(event.target.value)}>{['All courses', 'BSc Catering', 'Diploma in Catering', 'Diploma in Medical Lab Technology', 'Diploma in Health Care Assistant'].map((item) => <option key={item}>{item}</option>)}</select><label className="role-check-label"><input type="checkbox" checked={overdueOnly} onChange={(event) => setOverdueOnly(event.target.checked)} /> Overdue only</label></div>
        {Object.entries(groups).map(([key, rows]) => { const [course, groupBranch] = key.split('|'); const paid = rows.reduce((sum, row) => sum + amount(row[6]), 0); const total = rows.reduce((sum, row) => sum + amount(row[6]) + amount(row[7]), 0); return <div className="role-fee-group" key={key}><div className="role-fee-group-heading"><b>{course} <span>Year {rows[0][2].match(/Year (\d+)/)?.[1]}</span>{branch === 'All branches' && <span>{groupBranch}</span>}</b><small>Paid {`₹${paid.toLocaleString('en-IN')}`} of {`₹${total.toLocaleString('en-IN')}`} · {rows.filter((row) => row[9] === 'Overdue').length} overdue</small></div><OwnerTable headings={['STUDENT', 'COURSE / YEAR / UNIVERSITY', 'FEE TYPE', 'PAID', 'PAID THIS YEAR', 'BALANCE', 'LAST PAYMENT', 'STATUS', 'DETAILS']} rows={rows.map((row) => [<b key={row[0]}>{row[1]}</b>, row[2], row[4], row[5], row[6], row[7], row[8], row[9], <details key={`${row[0]}-detail`}><summary>Open</summary><OwnerTable headings={['DATE', 'FEE TYPE', 'AMOUNT', 'STATUS', 'BILL']} rows={[[row[8], row[4], row[5], row[9], row[0]]]} /></details>])} /></div>; })}
        {!visible.length && <p className="role-page-note">No students match. Clear the search or untick “Overdue only”.</p>}
      </section>
    </>;
  }
  if (page === 'budget') {
    const editingFields = categories.map((category) => ({
      name: category,
      label: `${category} budget (₹)`,
      type: 'number',
      min: 0,
      step: 1,
      required: true,
      value: String(customBudgets[branch]?.[category] ?? budgetByBranch[category] + branches.indexOf(branch) * 500),
    }));
    return <>
      <div className="role-page-heading"><div><h1>Budget vs actual</h1><p>Monthly budget by category. Salary actuals come from the staff list; other actuals are approved expenses this month.</p></div><button className="role-outline-button" onClick={() => branch === 'All branches' ? setNotice('Select one branch in the branch filter before editing its budget.') : setBudgetDialogOpen(true)}>Edit budgets</button></div>
      {branches.filter((name) => branch === 'All branches' || branch === name).map((name, branchIndex) => <section className="role-content-card" key={name}><h2>{name}</h2><OwnerTable headings={['CATEGORY', 'BUDGET', 'ACTUAL', 'USED']} rows={categories.map((category, index) => { const budget = customBudgets[name]?.[category] ?? budgetByBranch[category] + (branchIndex * 500); const percent = [92, 52, 64, 76, 81, 91, 70, 63, 42, 36][index] + (branchIndex % 2 ? 5 : 0); return [category, `₹${budget.toLocaleString('en-IN')}`, `₹${Math.round(budget * percent / 100).toLocaleString('en-IN')}`, `${percent}%`]; })} /></section>)}
      {budgetDialogOpen && <RoleActionDialog title={`Monthly budget · ${branch}`} fields={editingFields} submitLabel="Save budget" onClose={() => setBudgetDialogOpen(false)} onSubmit={(values) => {
        const next = Object.fromEntries(categories.map((category) => [category, Number(values[category])]));
        if (Object.values(next).some((amount) => !Number.isFinite(amount) || amount < 0)) return 'Enter a valid non-negative amount for every category.';
        setCustomBudgets((current) => ({ ...current, [branch]: next }));
        setNotice(`Budget updated for ${branch} in this session.`);
      }} />}
      {notice && <div className="role-notice-box" role="status">{notice}</div>}
    </>;
  }
  if (page === 'payroll') return <>
    <div className="role-page-heading"><div><h1>Payroll</h1><p>Salary plus approved incentives, minus PF, approved fines and loss of pay, for the month shown.</p></div><input type="month" defaultValue="2026-12" /></div>
    <div className="role-stat-grid role-small-stat-grid"><OwnerMetric icon="₹" label="Net payable" value={`₹${payrollRows.reduce((sum, row) => sum + Number(row[7].replace(/[^0-9]/g, '')), 0).toLocaleString('en-IN')}`} detail={`${payrollRows.length} staff`} color="green" /></div>
    <section className="role-content-card"><OwnerTable headings={['STAFF', 'BRANCH', 'BASE', 'INCENTIVE', 'PF', 'FINES', 'LOSS OF PAY', 'NET']} rows={payrollRows} /></section>
  </>;
  return <>
    <div className="role-page-heading"><div><h1>KPI, increments & incentives</h1><p>Scores come from live records: classes, attendance, collections, admissions and tasks. The system suggests; the owner decides.</p></div></div>
    <div className="role-stat-grid role-small-stat-grid"><OwnerMetric icon="◉" label="Team average" value={kpiAverage} detail="out of 100" color="green" /><OwnerMetric icon="★" label="Top performer" value={topStaff?.name.split(' ')[0] || '—'} detail={`score ${topStaff?.kpi ?? '—'}`} color="gold" /><OwnerMetric icon="!" label="Needs attention" value={belowTarget} detail="staff below 60" color="red" /><OwnerMetric icon="₹" label="Incentives suggested" value={`₹${totalIncentive.toLocaleString('en-IN')}`} detail="this month, awaiting decision" /></div>
    <section className="role-content-card"><div className="role-table-toolbar"><label><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search staff" /></label></div><OwnerTable headings={['STAFF', 'KPI SCORE', 'SUGGESTED RAISE', 'INCENTIVE', 'OWNER DECISION']} rows={kpiRows.filter((row) => row.join(' ').toLowerCase().includes(query.toLowerCase()))} /></section>
    <section className="role-content-card"><h2>How suggestions are worked out</h2><p>Increment tiers for staff with 6+ months of service: KPI 85+ → 10%, 70+ → 7%, 55+ → 4%. Incentive: KPI 90+ earns 10% of salary, KPI 80+ earns 5%. Marketing earns ₹1,000 per admission plus ₹2,000 for beating the monthly target.</p><p>Scores are calculated from live records for classes, practicals, attendance, marketing, admissions, fees, tasks, expenses, university work, issues and budget.</p></section>
  </>;
}
