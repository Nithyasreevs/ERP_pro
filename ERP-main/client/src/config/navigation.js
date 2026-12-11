/**
 * Exact Role-Based Navigation & Hub Tab Config
 * Matches NAVS from ARROW_Institute_ERP.html + client specification.
 */

export const ROLE_META = {
  owner: { label: 'Owner', homePath: '/owner/overview', scopeLabel: 'All 4 Branches' },
  head: { label: 'Branch Head', homePath: '/head/overview', scopeLabel: 'Single Branch' },
  admin: { label: 'Admin Office', homePath: '/admin/overview', scopeLabel: 'Branch Office' },
  accountant: { label: 'Accountant', homePath: '/accountant/overview', scopeLabel: 'Branch Accounts' },
  teacher: { label: 'Teaching Staff', homePath: '/teacher/overview', scopeLabel: 'Own Classes' },
};

export const MARKETING_HUB_TABS = [
  { id: 'mk_school', label: 'School visits' },
  { id: 'field', label: 'Field team' },
  { id: 'mk_tele', label: 'Tele calling' },
  { id: 'mk_dist', label: 'Distribution' },
  { id: 'mk_staff', label: 'Staff targets' },
];

export const BUILDING_HUB_TABS = [
  { id: 'b_inv', label: 'Inventory' },
  { id: 'b_appr', label: 'Approvals & licences' },
  { id: 'b_maint', label: 'Maintenance' },
  { id: 'b_req', label: 'Requirements' },
];

export const ROLE_NAVS = {
  owner: [
    {
      group: 'Control',
      items: [
        { key: 'overview', label: 'Overview', path: '/owner/overview', icon: 'LayoutDashboard' },
        { key: 'approvals', label: 'Approvals', path: '/owner/approvals', icon: 'CheckSquare', badgeKey: 'approvals' },
      ],
    },
    {
      group: 'Academics',
      items: [
        { key: 'calendar', label: 'Academic calendar', path: '/owner/calendar', icon: 'Calendar' },
        { key: 'syllabus', label: 'Syllabus progress', path: '/owner/syllabus', icon: 'BookOpen' },
        { key: 'practicals', label: 'Practicals & exams', path: '/owner/practicals', icon: 'FlaskConical' },
        { key: 'students', label: 'Students', path: '/owner/students', icon: 'GraduationCap' },
        { key: 'idcards', label: 'Student ID cards', path: '/owner/idcards', icon: 'IdCard' },
      ],
    },
    {
      group: 'Growth',
      items: [
        { key: 'leads', label: 'Admissions pipeline', path: '/owner/leads', icon: 'TrendingUp' },
        { key: 'field', label: 'Field team (GPS)', path: '/owner/field', icon: 'MapPin' },
      ],
    },
    {
      group: 'Money',
      items: [
        { key: 'finance', label: 'Fees collection', path: '/owner/finance', icon: 'IndianRupee' },
        { key: 'expenses', label: 'Expenses', path: '/owner/expenses', icon: 'Receipt' },
        { key: 'budget', label: 'Budget', path: '/owner/budget', icon: 'PieChart' },
        { key: 'payroll', label: 'Payroll', path: '/owner/payroll', icon: 'Wallet' },
      ],
    },
    {
      group: 'People & rules',
      items: [
        { key: 'kpi', label: 'KPI/increments/incentives', path: '/owner/kpi', icon: 'Award' },
        { key: 'sop', label: 'SOP & fines', path: '/owner/sop', icon: 'ShieldAlert' },
        { key: 'people', label: 'People & HR', path: '/owner/people', icon: 'Users' },
        { key: 'tasks', label: 'To-do calendar', path: '/owner/tasks', icon: 'ListTodo' },
        { key: 'leave', label: 'Leave', path: '/owner/leave', icon: 'CalendarOff' },
      ],
    },
    {
      group: 'System',
      items: [
        { key: 'requests', label: 'Needs & complaints', path: '/owner/requests', icon: 'MessageSquareWarning', badgeKey: 'requests' },
        { key: 'issues', label: 'Issues', path: '/owner/issues', icon: 'AlertTriangle' },
        { key: 'messages', label: 'Messages', path: '/owner/messages', icon: 'Send' },
        { key: 'audit', label: 'Audit log', path: '/owner/audit', icon: 'History' },
        { key: 'settings', label: 'Settings', path: '/owner/settings', icon: 'Settings' },
      ],
    },
  ],

  head: [
    {
      group: 'Home',
      items: [
        { key: 'overview', label: 'Dashboard', path: '/head/overview', icon: 'LayoutDashboard' },
        { key: 'approvals', label: 'Approvals', path: '/head/approvals', icon: 'CheckSquare', badgeKey: 'approvals' },
      ],
    },
    {
      group: 'Academics',
      items: [
        { key: 'calendar', label: 'Work calendar', path: '/head/calendar', icon: 'Calendar' },
        { key: 'syllabus', label: 'Syllabus progress', path: '/head/syllabus', icon: 'BookOpen' },
        { key: 'practicals', label: 'Practicals & assignments', path: '/head/practicals', icon: 'FlaskConical' },
        { key: 'assess', label: 'Assessments & exams', path: '/head/assess', icon: 'FileCheck2' },
        { key: 'attendance', label: 'Attendance', path: '/head/attendance', icon: 'ClipboardCheck' },
      ],
    },
    {
      group: 'Finance',
      items: [
        { key: 'finance', label: 'Fees collection', path: '/head/finance', icon: 'IndianRupee' },
        { key: 'expenses', label: 'Expenses', path: '/head/expenses', icon: 'Receipt' },
        { key: 'budget', label: 'Budget', path: '/head/budget', icon: 'PieChart' },
        { key: 'payroll', label: 'Payroll & rent', path: '/head/payroll', icon: 'Wallet' },
      ],
    },
    {
      group: 'Students',
      items: [
        { key: 'students', label: 'Student applications', path: '/head/students', icon: 'GraduationCap' },
        { key: 'idcards', label: 'Student ID cards', path: '/head/idcards', icon: 'IdCard' },
        { key: 'placement', label: 'Placement & training', path: '/head/placement', icon: 'Briefcase' },
        { key: 'squeries', label: 'Student queries', path: '/head/squeries', icon: 'HelpCircle' },
      ],
    },
    {
      group: 'Operations',
      items: [
        { key: 'mk', label: 'Marketing hub', path: '/head/marketing-hub', icon: 'Megaphone' },
        { key: 'bld', label: 'Building hub', path: '/head/building-hub', icon: 'Building2' },
      ],
    },
    {
      group: 'People & rules',
      items: [
        { key: 'kpi', label: 'KPI', path: '/head/kpi', icon: 'Award' },
        { key: 'sop', label: 'SOP & fines', path: '/head/sop', icon: 'ShieldAlert' },
        { key: 'people', label: 'People & HR', path: '/head/people', icon: 'Users' },
        { key: 'leave', label: 'Leave', path: '/head/leave', icon: 'CalendarOff' },
        { key: 'requests', label: 'Needs & complaints', path: '/head/requests', icon: 'MessageSquareWarning', badgeKey: 'requests' },
        { key: 'messages', label: 'Messages', path: '/head/messages', icon: 'Send' },
      ],
    },
  ],

  admin: [
    {
      group: 'Office',
      items: [{ key: 'overview', label: 'Overview', path: '/admin/overview', icon: 'LayoutDashboard' }],
    },
    {
      group: 'Work',
      items: [
        { key: 'students', label: 'Students', path: '/admin/students', icon: 'GraduationCap' },
        { key: 'leads', label: 'Admissions pipeline', path: '/admin/leads', icon: 'TrendingUp' },
        { key: 'field', label: 'Field team (GPS)', path: '/admin/field', icon: 'MapPin', marketingOnly: true },
        { key: 'practicals', label: 'Exams & university', path: '/admin/exams', icon: 'FileCheck2' },
        { key: 'calendar', label: 'Academic calendar', path: '/admin/calendar', icon: 'Calendar' },
        { key: 'issues', label: 'Issues', path: '/admin/issues', icon: 'AlertTriangle' },
        { key: 'idcards', label: 'Student ID cards', path: '/admin/idcards', icon: 'IdCard' },
      ],
    },
    {
      group: 'Me',
      items: [
        { key: 'tasks', label: 'To-do calendar', path: '/admin/tasks', icon: 'ListTodo' },
        { key: 'leave', label: 'Leave', path: '/admin/leave', icon: 'CalendarOff' },
        { key: 'kpi', label: 'My KPI & incentive', path: '/admin/kpi', icon: 'Award' },
        { key: 'requests', label: 'Needs & complaints', path: '/admin/requests', icon: 'MessageSquareWarning' },
        { key: 'sop', label: 'My fines', path: '/admin/fines', icon: 'ShieldAlert' },
        { key: 'salary', label: 'My salary', path: '/admin/salary', icon: 'Wallet' },
        { key: 'messages', label: 'Messages', path: '/admin/messages', icon: 'Send' },
      ],
    },
  ],

  accountant: [
    {
      group: 'Accounts',
      items: [
        { key: 'overview', label: 'Overview', path: '/accountant/overview', icon: 'LayoutDashboard' },
        { key: 'recordpay', label: 'Record fee payment', path: '/accountant/record-payment', icon: 'CreditCard' },
        { key: 'recordexp', label: 'Record expense', path: '/accountant/record-expense', icon: 'ReceiptText' },
        { key: 'finance', label: 'Fees collection', path: '/accountant/finance', icon: 'IndianRupee' },
        { key: 'attendance', label: 'Attendance', path: '/accountant/attendance', icon: 'ClipboardCheck' },
        { key: 'admission', label: 'New admission', path: '/accountant/new-admission', icon: 'UserPlus' },
        { key: 'idcards', label: 'Student ID cards', path: '/accountant/idcards', icon: 'IdCard' },
      ],
    },
    {
      group: 'Me',
      items: [
        { key: 'tasks', label: 'To-do calendar', path: '/accountant/tasks', icon: 'ListTodo' },
        { key: 'leave', label: 'Leave', path: '/accountant/leave', icon: 'CalendarOff' },
        { key: 'kpi', label: 'My KPI', path: '/accountant/kpi', icon: 'Award' },
        { key: 'requests', label: 'Needs & complaints', path: '/accountant/requests', icon: 'MessageSquareWarning' },
      ],
    },
  ],

  teacher: [
    {
      group: 'Teaching',
      items: [
        { key: 'overview', label: 'My day', path: '/teacher/overview', icon: 'LayoutDashboard' },
        { key: 'calendar', label: 'Timetable & tasks', path: '/teacher/timetable', icon: 'Calendar' },
        { key: 'practicals', label: 'Practicals & assignments', path: '/teacher/practicals', icon: 'FlaskConical' },
        { key: 'syllabus', label: 'Syllabus', path: '/teacher/syllabus', icon: 'BookOpen' },
        { key: 'marketing', label: 'Marketing', path: '/teacher/marketing', icon: 'Megaphone' },
      ],
    },
    {
      group: 'Performance & others',
      items: [
        { key: 'kpi', label: 'KPI & incentive', path: '/teacher/kpi', icon: 'Award' },
        { key: 'leave', label: 'Leave', path: '/teacher/leave', icon: 'CalendarOff' },
        { key: 'requests', label: 'Needs & complaints', path: '/teacher/requests', icon: 'MessageSquareWarning' },
        { key: 'sop', label: 'Fines', path: '/teacher/fines', icon: 'ShieldAlert' },
        { key: 'salary', label: 'Salary', path: '/teacher/salary', icon: 'Wallet' },
      ],
    },
  ],
};

export function getNavForUser(user) {
  if (!user) return [];
  const groups = ROLE_NAVS[user.role] || [];
  return groups.map((g) => ({
    ...g,
    items: g.items.filter((item) => {
      if (item.marketingOnly && !(user.role === 'admin' && user.isMarketing)) {
        return false;
      }
      return true;
    }),
  }));
}
