import { CalendarDays, CheckSquare, ClipboardList, FileCheck2, FileText, GraduationCap, LayoutDashboard, MapPinned, MessageSquareWarning, ShieldAlert, UserRound, Users, Wallet } from 'lucide-react';

export const ADMIN_OFFICE_NAV = [
  { group: 'Office', items: [{ label: 'Overview', path: '/admin-office', icon: LayoutDashboard }] },
  { group: 'Work', items: [{ label: 'Students', path: '/admin-office/students', icon: GraduationCap }, { label: 'Admissions pipeline', path: '/admin-office/admissions', icon: Users }, { label: 'Field team (GPS)', path: '/admin-office/field-team', icon: MapPinned }, { label: 'Exams & university', path: '/admin-office/exams', icon: FileCheck2 }, { label: 'Academic calendar', path: '/admin-office/calendar', icon: CalendarDays }, { label: 'Issues', path: '/admin-office/issues', icon: ShieldAlert }, { label: 'Student ID cards', path: '/admin-office/id-cards', icon: FileText }] },
  { group: 'Me', items: [{ label: 'To-do calendar', path: '/admin-office/tasks', icon: ClipboardList }, { label: 'Leave', path: '/admin-office/leave', icon: CalendarDays }, { label: 'My KPI & incentive', path: '/admin-office/kpi', icon: CheckSquare }, { label: 'Needs & complaints', path: '/admin-office/requests', icon: MessageSquareWarning }, { label: 'My fines', path: '/admin-office/fines', icon: ShieldAlert }, { label: 'My salary', path: '/admin-office/salary', icon: Wallet }, { label: 'Messages', path: '/admin-office/messages', icon: MessageSquareWarning }] },
];
export const ADMIN_OFFICE_PAGES = ADMIN_OFFICE_NAV.flatMap((group) => group.items);
