import { Banknote, CalendarDays, CheckSquare, ClipboardList, FileText, GraduationCap, HelpCircle, IndianRupee, LayoutDashboard, UserCheck, UserPlus, Wallet } from 'lucide-react';

export const ACCOUNTANT_NAV = [
  { group: 'Accounts', items: [{ label: 'Overview', path: '/accountant', icon: LayoutDashboard }, { label: 'Record fee payment', path: '/accountant/record-payment', icon: IndianRupee }, { label: 'Fees collection', path: '/accountant/fees', icon: Wallet }, { label: 'Record expense', path: '/accountant/record-expense', icon: Banknote }, { label: 'Daily close', path: '/accountant/daily-close', icon: CheckSquare }] },
  { group: 'Students', items: [{ label: 'New admission', path: '/accountant/new-admission', icon: UserPlus }, { label: 'Student ID cards', path: '/accountant/id-cards', icon: GraduationCap }] },
  { group: 'Me', items: [{ label: 'To-do calendar', path: '/accountant/tasks', icon: CalendarDays }, { label: 'Attendance', path: '/accountant/attendance', icon: UserCheck }, { label: 'Leave', path: '/accountant/leave', icon: CalendarDays }, { label: 'My KPI', path: '/accountant/kpi', icon: ClipboardList }, { label: 'Needs & complaints', path: '/accountant/requests', icon: HelpCircle }] },
];
export const ACCOUNTANT_PAGES = ACCOUNTANT_NAV.flatMap((group) => group.items);
