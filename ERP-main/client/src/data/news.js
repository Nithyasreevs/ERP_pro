/**
 * Sample News & Campus Calendar Events (Part 4.4).
 *
 * CLIENT NOTE:
 * All items below use relative dates from `BASE_DATE` with branded category tiles
 * (Admissions, Academics, Placements) instead of stock news photos.
 * Sample schedule - updated by the Admin Desk. Replace with live notices before launch.
 */
export const BASE_DATE = new Date('2026-12-09T00:00:00');

const addDays = (offset) => {
  const d = new Date(BASE_DATE);
  d.setDate(d.getDate() + offset);
  return d;
};

const formatIndianDate = (dateObj) => {
  const day = String(dateObj.getDate()).padStart(2, '0');
  const month = dateObj.toLocaleString('en-GB', { month: 'short' });
  const year = dateObj.getFullYear();
  return `${day}-${month}-${year}`;
};

const toBadge = (dateObj) => ({
  day: String(dateObj.getDate()).padStart(2, '0'),
  month: dateObj.toLocaleString('en-GB', { month: 'short' }).toUpperCase(),
});

// Sample news items driven with neutral category tiles
export const LATEST_NEWS = [
  {
    id: 'n1',
    date: formatIndianDate(addDays(-1)),
    category: 'Admissions',
    icon: 'ClipboardCheck',
    tone: 'brand',
    headline: 'Admissions Helpdesk Open for Upcoming Vocational Batches',
    summary: 'Prospective trainees and parents can visit our counselling desk for Catering & Paramedical guidance.',
  },
  {
    id: 'n2',
    date: formatIndianDate(addDays(-7)),
    category: 'Academics',
    icon: 'GraduationCap',
    tone: 'navy',
    headline: 'Annual Culinary & Healthcare Skill Showcase Highlights',
    summary: 'Students demonstrated live hospitality plating, mock service setups, and practical lab procedures.',
  },
  {
    id: 'n3',
    date: formatIndianDate(addDays(-15)),
    category: 'Placements',
    icon: 'Briefcase',
    tone: 'teal',
    headline: 'Career Preparation & Campus Interview Readiness Session',
    summary: 'Graduating learners participated in grooming clinics, mock interviews, and employer interactions.',
  },
];

// Sample upcoming calendar events and notices driven relative to BASE_DATE
const d1 = addDays(5);
const d2 = addDays(9);
const d3 = addDays(13);
const d4 = addDays(28);

export const EVENTS_AND_ANNOUNCEMENTS = {
  events: [
    { id: 'e1', ...toBadge(d1), title: 'Paramedical Practical Orientation Session', venue: 'Skill Lab · Morning Session' },
    { id: 'e2', ...toBadge(d2), title: 'Hospitality Culinary Demonstration Day', venue: 'Training Kitchen · Forenoon' },
    { id: 'e3', ...toBadge(d3), title: 'Pre-Placement Grooming & Mock Interview Clinic', venue: 'Main Hall · Forenoon' },
    { id: 'e4', ...toBadge(d4), title: 'New Batch Orientation & Counselling Desk', venue: 'Kovilpatti Campus · Morning' },
  ],
  announcements: [
    { id: 'a1', ...toBadge(addDays(1)), title: 'Practical kit & uniform measurement schedule notice', venue: 'Student Helpdesk' },
    { id: 'a2', ...toBadge(addDays(4)), title: 'Semester academic document window open for candidates', venue: 'Admin Office' },
    { id: 'a3', ...toBadge(addDays(8)), title: 'Industrial Exposure Training (IET) logbook briefing', venue: 'Training Desk' },
    { id: 'a4', ...toBadge(addDays(12)), title: 'Parent & student counselling desk open during working days', venue: 'Admissions Office' },
  ],
  miniCalendarDays: [
    { ...toBadge(d1), label: 'Skill Lab', active: true },
    { ...toBadge(d2), label: 'Kitchen', active: true },
    { ...toBadge(d3), label: 'Career', active: true },
    { ...toBadge(d4), label: 'Intake', active: false },
  ],
};
