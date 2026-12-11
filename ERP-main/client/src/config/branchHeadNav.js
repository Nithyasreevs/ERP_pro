import {
  Activity, Banknote, BookOpen, BriefcaseBusiness, Building2, CalendarDays, CheckSquare,
  ClipboardCheck, ClipboardList, FileCheck2, FileText, GraduationCap, HelpCircle, IndianRupee,
  LayoutDashboard, Megaphone, MessageSquareWarning, Receipt, ShieldAlert, UserCheck, Users, Wallet,
} from 'lucide-react';

export const BRANCH_HEAD_NAV = [
  { group: 'Home', items: [{ label: 'Dashboard', path: '/branch-head', icon: LayoutDashboard }, { label: 'Approvals', path: '/branch-head/approvals', icon: CheckSquare, badge: '9' }] },
  { group: 'Academics', items: [{ label: 'Work calendar', path: '/branch-head/calendar', icon: CalendarDays }, { label: 'Syllabus progress', path: '/branch-head/syllabus', icon: BookOpen }, { label: 'Practicals & assignments', path: '/branch-head/practicals', icon: ClipboardList }, { label: 'Assessments & exams', path: '/branch-head/exams', icon: FileCheck2 }, { label: 'Attendance', path: '/branch-head/attendance', icon: UserCheck }] },
  { group: 'Finance', items: [{ label: 'Fees collection', path: '/branch-head/fees', icon: IndianRupee }, { label: 'Expenses', path: '/branch-head/expenses', icon: Receipt }, { label: 'Budget', path: '/branch-head/budget', icon: Activity }, { label: 'Payroll & rent', path: '/branch-head/payroll', icon: Wallet }, { label: 'Daily close', path: '/branch-head/daily-close', icon: Banknote }] },
  { group: 'Students', items: [{ label: 'Student applications', path: '/branch-head/applications', icon: GraduationCap }, { label: 'Student ID cards', path: '/branch-head/id-cards', icon: FileText }, { label: 'Placement & training', path: '/branch-head/placements', icon: BriefcaseBusiness }, { label: 'Student queries', path: '/branch-head/queries', icon: HelpCircle }] },
  { group: 'Operations', items: [{ label: 'Marketing', path: '/branch-head/marketing', icon: Megaphone }, { label: 'Building', path: '/branch-head/building', icon: Building2 }] },
  { group: 'People & rules', items: [{ label: 'KPI', path: '/branch-head/kpi', icon: Activity }, { label: 'SOP & fines', path: '/branch-head/sop', icon: ShieldAlert }, { label: 'People & HR', path: '/branch-head/people', icon: Users }, { label: 'Leave', path: '/branch-head/leave', icon: CalendarDays }, { label: 'Needs & complaints', path: '/branch-head/requests', icon: MessageSquareWarning }, { label: 'Messages', path: '/branch-head/messages', icon: MessageSquareWarning }, { label: 'Weekly review', path: '/branch-head/weekly-review', icon: ClipboardCheck }] },
];

export const BRANCH_HEAD_PAGES = BRANCH_HEAD_NAV.flatMap((group) => group.items);
