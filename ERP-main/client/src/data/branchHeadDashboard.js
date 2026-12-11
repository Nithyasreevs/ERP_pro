/**
 * Sample data for the Branch Head dashboard.
 * Replace with API calls (TanStack Query) once the /api/branch-head/* routes exist.
 */
export const branchHeadDashboard = {
  user: { name: 'Kavitha R', branch: 'Kovilpatti Main Campus' },

  today: [
    { key: 'collection', label: 'Today collection', value: '₹48,500', note: '12 verified payments', tone: 'success', icon: 'IndianRupee' },
    { key: 'expense', label: 'Today expense', value: '₹6,200', note: '2 pending approval', tone: 'navy', icon: 'Receipt' },
    { key: 'staff', label: 'Staff present', value: '17 / 19', note: '1 on leave, 1 not in', tone: 'gold', icon: 'UserCheck' },
    { key: 'students', label: 'Student attendance', value: '86%', note: '214 of 249 in 9 classes', tone: 'success', icon: 'GraduationCap' },
    { key: 'admissions', label: 'Admissions today', value: '3', note: 'From 11 new enquiries', tone: 'teal', icon: 'UserPlus' },
    { key: 'followups', label: 'Follow-ups due', value: '14', note: '6 overdue', tone: 'danger', icon: 'PhoneCall' },
  ],

  targets: {
    daysLeft: 20,
    items: [
      { label: 'Admissions', done: 18, target: 30, display: '18 / 30', note: 'Need 0.6 per day to reach target' },
      { label: 'Fee collection', done: 6.2, target: 9, display: '₹6.2L / ₹9L', note: '₹2.8L still expected this month' },
      { label: 'Class delivery', done: 91, target: 100, display: '91%', note: '4 planned classes never marked' },
    ],
  },

  attention: [
    { text: 'Fire safety licence expires in 18 days', tag: 'Urgent', tone: 'danger' },
    { text: 'Kitchen gas issue open for 5 days', tag: 'Overdue', tone: 'danger' },
    { text: 'Cash box at ₹62,000, last deposit 4 days ago', tag: 'Deposit', tone: 'gold' },
    { text: 'DMLT 2nd year syllabus 12% behind plan', tag: 'Review', tone: 'gold' },
  ],

  approvals: [
    { label: 'Fee payments to verify', count: 4 },
    { label: 'Expenses', count: 2 },
    { label: 'Leave requests', count: 2 },
    { label: 'SOP fines and disputes', count: 1 },
  ],

  riskStudents: [
    { name: 'Arun M', course: 'Diploma in Catering', attendance: 58, overdue: '₹18,000 · 64 days', score: 41, risk: 'High' },
    { name: 'Divya S', course: 'Diploma in MLT', attendance: 66, overdue: '₹9,500 · 35 days', score: 62, risk: 'High' },
    { name: 'Rahul K', course: 'BSc Catering', attendance: 81, overdue: '₹22,000 · 71 days', score: 38, risk: 'High' },
    { name: 'Priya V', course: 'Health Care Assistant', attendance: 70, overdue: null, score: 44, risk: 'Medium' },
  ],

  feeAgeing: [
    { band: '0–30 days', amount: 190000, students: 21 },
    { band: '31–60 days', amount: 120000, students: 9 },
    { band: '60+ days', amount: 90000, students: 6 },
  ],

  staffKpi: [
    { name: 'Naveen S', role: 'Marketing', kpi: 94, note: 'Incentive' },
    { name: 'Meena P', role: 'Teaching', kpi: 91, note: 'Incentive' },
    { name: 'Suresh T', role: 'Accounts', kpi: 84, note: '' },
    { name: 'Ravi G', role: 'Teaching', kpi: 62, note: '2 SOP fines' },
    { name: 'Anitha L', role: 'Admin', kpi: 58, note: '' },
  ],

  marketing: [
    { label: 'School visits this month', value: '14' },
    { label: 'Students reached', value: '1,260' },
    { label: 'Tele-calls · enquiries', value: '412 · 38' },
    { label: 'Field team out now', value: '3 (GPS on)' },
    { label: 'Best source', value: 'Referrals · 7 admits' },
  ],
};