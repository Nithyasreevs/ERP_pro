import { Bell, BookOpen, CalendarDays, ClipboardCheck, FileBadge, FileCheck2, GraduationCap, HelpCircle, Home, IdCard, IndianRupee, MessageSquare, School, Star, UserRound, Users, Wallet } from 'lucide-react';
import { studentFeatures } from './studentFeatures';

const core = [
  { label: 'Home', path: '/student', icon: Home, key: 'home' },
  { label: 'Timetable', path: '/student/timetable', icon: CalendarDays, key: 'timetable' },
  { label: 'Attendance', path: '/student/attendance', icon: ClipboardCheck, key: 'attendance' },
  { label: 'Fees', path: '/student/fees', icon: IndianRupee, key: 'fees' },
  { label: 'Results', path: '/student/results', icon: GraduationCap, key: 'results' },
];

export const STUDENT_NAV = [
  ...core,
  { label: 'Assignments & practicals', path: '/student/assignments', icon: FileCheck2, key: 'assignments' },
  { label: 'Syllabus', path: '/student/syllabus', icon: BookOpen, key: 'syllabus' },
  { label: 'Exams & hall tickets', path: '/student/exams', icon: School, key: 'exams' },
  { label: 'Calendar', path: '/student/calendar', icon: CalendarDays, key: 'calendar' },
  { label: 'Notices', path: '/student/notices', icon: Bell, key: 'notices' },
  { label: 'Placement', path: '/student/placement', icon: Users, key: 'placement' },
  { label: 'ID card', path: '/student/id-card', icon: IdCard, key: 'idCard' },
  { label: 'Leave', path: '/student/leave', icon: CalendarDays, key: 'leave' },
  { label: 'Certificates', path: '/student/certificates', icon: FileBadge, key: 'certificates' },
  ...(studentFeatures.hostel ? [{ label: 'Hostel', path: '/student/hostel', icon: School, key: 'hostel' }] : []),
  ...(studentFeatures.feedback ? [{ label: 'Feedback', path: '/student/feedback', icon: Star, key: 'feedback' }] : []),
  { label: 'Help & queries', path: '/student/help', icon: HelpCircle, key: 'help' },
  { label: 'My profile', path: '/student/profile', icon: UserRound, key: 'profile' },
];
export const STUDENT_BOTTOM_NAV = core.filter((item) => ['home', 'timetable', 'fees', 'results'].includes(item.key));
export const STUDENT_MORE_NAV = STUDENT_NAV.filter((item) => !['home', 'timetable', 'fees', 'results'].includes(item.key));
