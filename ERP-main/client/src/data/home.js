import { IMAGES } from './images';

/**
 * Static content for the public Home page (`/`).
 * Notes on items to confirm with the client live in code comments only.
 */

// Sample ticker announcements; update when live academic notices are published
export const FLASH_NEWS = [
  { id: 'f1', tag: 'Admissions', text: 'Admissions desk open for Hotel Management & Paramedical vocational courses — Enquire online.' },
  { id: 'f2', tag: 'Courses', text: 'BSc Catering, Diploma in Catering, DMLT & Health Care Assistant programmes affiliated with Universities / Statutory Bodies.' },
  { id: 'f3', tag: 'Training', text: 'Hands-on simulation lab hours, Industrial Exposure Training & On-the-Job Training integrated across terms.' },
  { id: 'f4', tag: 'Careers', text: 'Placement assistance across domestic and international hospitality & healthcare sectors.' },
];

export const UTILITY_LINKS = [
  { label: 'Students', href: '#erp-portal' },
  { label: 'Faculty & Staff', href: '#erp-portal' },
  { label: 'Parents', href: '#contact' },
  { label: 'Careers', href: '#recruiters' },
  { label: 'Fee Payment', href: '#erp-portal' },
];

export const ERP_DROPDOWN_ROLES = [
  { label: 'Owner', desc: 'Institute oversight & approvals', href: '#erp-portal' },
  { label: 'Branch Head', desc: 'Campus operations & sign-offs', href: '#erp-portal' },
  { label: 'Admin Office', desc: 'Enquiries, exams & students', href: '#erp-portal' },
  { label: 'Accountant', desc: 'Fees, receipts & expenses', href: '#erp-portal' },
  { label: 'Teaching Staff', desc: 'Timetable, syllabus & labs', href: '#erp-portal' },
  { label: 'Student', desc: 'Attendance, fees & academics', href: '#erp-portal' },
];

// Scroll-spy nav groups matching Part 4.1 & Part 4.2 section sequence
export const MAIN_NAV = [
  { key: 'home', label: 'Home', href: '#top', sectionId: 'top' },
  { key: 'whyOscar', label: 'Why Oscar', href: '#why-oscar', sectionId: 'why-oscar' },
  { key: 'academics', label: 'Academics', href: '#academics', sectionId: 'academics' },
  { key: 'campusLife', label: 'Campus Life', href: '#campus-life', sectionId: 'campus-life' },
  { key: 'recruiters', label: 'Recruiters', href: '#recruiters', sectionId: 'recruiters' },
  { key: 'contact', label: 'Contact', href: '#contact', sectionId: 'contact' },
];

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    badge: 'DMLT · DHCA · PRACTICAL TRAINING LABS',
    eyebrow: 'School of Paramedical Sciences',
    isMainSlide: true,
    subline:
      'Hands-on vocational training in Medical Lab Technology, Health Care Assistance, Catering, and Hotel Management in Kovilpatti.',
    caption: 'University-Affiliated Degree & Diploma Programmes · IET & Practical Competency',
    image: IMAGES.hero1.src,
    alt: IMAGES.hero1.alt,
    width: IMAGES.hero1.width,
    height: IMAGES.hero1.height,
  },
  {
    id: 'slide-2',
    badge: 'BSC CATERING · DIPLOMA IN CATERING',
    eyebrow: 'School of Hotel Management & Catering',
    isMainSlide: false,
    headlinePrefix: 'Master',
    headlineHighlight: 'Culinary Arts',
    headlineSuffix: '& Hospitality Management',
    subline:
      'Train inside commercial kitchens, bakery stations, and mock dining halls paired with guided Industrial Exposure Training.',
    caption: 'Alagappa · Lingaya · BEST · BSS Affiliated Programmes',
    image: IMAGES.hero2.src,
    alt: IMAGES.hero2.alt,
    width: IMAGES.hero2.width,
    height: IMAGES.hero2.height,
  },
  {
    id: 'slide-3',
    badge: 'OSCAR CHARITABLE TRUST · KOVILPATTI',
    eyebrow: 'Oscar Institute of Science and Management',
    isMainSlide: false,
    headlinePrefix: 'Practical',
    headlineHighlight: 'Skill Development',
    headlineSuffix: 'With Placement Guidance',
    subline:
      '1000+ employments supported with 20+ placement tie-ups across hospitality and healthcare organisations.',
    caption: 'Admissions Open · Visit Our Campus on Suba Nagar Main Road, Kovilpatti',
    image: IMAGES.hero3.src,
    alt: IMAGES.hero3.alt,
    width: IMAGES.hero3.width,
    height: IMAGES.hero3.height,
  },
];

// Single Trust Strip (equal-height cards)
export const TRUST_STRIP = [
  {
    icon: 'GraduationCap',
    label: 'University Affiliations',
    sub: 'Alagappa · Lingaya · BEST · BSS',
  },
  {
    icon: 'ShieldCheck',
    label: 'Approved Curriculum',
    sub: 'All courses are affiliated and approved by Universities or Statutory Departments',
  },
  {
    icon: 'Compass',
    label: 'Industrial Exposure',
    sub: 'Hotels & Healthcare Rotations',
  },
  {
    icon: 'Briefcase',
    label: 'Placement Cell',
    sub: 'Domestic & Overseas Career Drives',
  },
];

export const STATS_BAND = [
  { id: 'experience', icon: 'Award', value: 25, suffix: '+', label: 'Years of Experience', note: '' },
  { id: 'branches', icon: 'Building2', value: 10, suffix: '+', label: 'Branches', note: '' },
  { id: 'placement', icon: 'Handshake', value: 100, suffix: '%', label: 'Placement', note: '' },
  { id: 'graduated', icon: 'GraduationCap', value: 15000, suffix: '+', label: 'Students Graduated', note: '' },
];

export const ABOUT_SECTION = {
  eyebrow: 'Why Choose Oscar Institute',
  heading: 'Shaping Success Through Experimental Pedagogy',
  intro:
    'Operated under Oscar Charitable Trust, our teaching blends classroom clarity with daily guided practice in commercial kitchens, dining rooms, and medical diagnostic labs.',
  images: [IMAGES.about1, IMAGES.about2, IMAGES.about3],
  sinceBadge: { label: 'Alumni placed', value: '1000+ Employments' },
  features: [
    {
      id: 'sim',
      icon: 'FlaskConical',
      accent: 'brand',
      title: 'Simulation Labs',
      description: 'Commercial culinary benches, mock dining halls, and healthcare ward skill labs.',
    },
    {
      id: 'iet',
      icon: 'Building2',
      accent: 'navy',
      title: 'Industrial Exposure Training',
      description: 'Guided hospitality and hospital rotations built directly into the academic schedule.',
    },
    {
      id: 'ojt',
      icon: 'Briefcase',
      accent: 'teal',
      title: 'On-the-Job Training',
      description: 'Supervised OJT shifts building service discipline, ward ethics, and speed.',
    },
    {
      id: 'place',
      icon: 'Award',
      accent: 'gold',
      title: 'Placement Support',
      description: 'Campus recruitment drives, interview preparation, and overseas career guidance.',
    },
  ],
  vision:
    'Our vision is to create social change through education and provide equal opportunities for all. To be a pioneering Hotel Management Institute in Tamil Nadu, our ambition is to create world-class leaders through innovative learning methods and through them contribute to social progress.',
  mission:
    "Our mission is to bring out the hidden professional skills and unique talents in each and every one of us. Oscar Institute goes beyond mere textbook knowledge and instills the self-confidence needed to succeed in today's fast-paced environment, ensuring the future of our students with the pride of being the Best Hotel Management College in Tamil Nadu.",
};

export const TRAINING_PATH = [
  { step: 1, icon: 'BookOpen', title: 'Classroom', caption: 'Core theory, hygiene standards & hospitality etiquette' },
  { step: 2, icon: 'FlaskConical', title: 'Simulation Lab', caption: 'Guided culinary drills & diagnostic ward practice' },
  { step: 3, icon: 'Building2', title: 'Industrial Exposure', caption: 'Rotations in leading hotels & partner hospitals' },
  { step: 4, icon: 'ClipboardCheck', title: 'On-the-Job Training', caption: 'Real shift responsibility with mentor supervision' },
  { step: 5, icon: 'Award', title: 'Placement', caption: 'Domestic & international career onboarding', highlight: true },
];

export const ADMISSION_PROCESS = [
  { step: 1, icon: 'MessageSquarePlus', title: 'Enquire', detail: 'Submit the online admission form or visit our Kovilpatti campus helpdesk.' },
  { step: 2, icon: 'UserCheck', title: 'Counselling', detail: 'Review course structure, training labs, and university pathways with faculty mentors.' },
  { step: 3, icon: 'FileCheck2', title: 'Documents & Fee', detail: 'Present academic certificates, photo ID proof, and complete registration.' },
  { step: 4, icon: 'GraduationCap', title: 'Join Batch', detail: 'Receive uniform kit, practical lab schedule, and orientation details.' },
];

export const CAMPUS_TOUR = {
  eyebrow: 'About the Institute',
  title: 'WHY OSCAR ?',
  subtitle:
    'Oscar Institute of Science and Management stands as a career-focused vocational institution dedicated to Catering, Hotel Management, and Paramedical Healthcare in Kovilpatti — blending classroom foundations with guided weekly practicals.',
  vision: ABOUT_SECTION.vision,
  mission: ABOUT_SECTION.mission,
  highlights: [
    'Commercial Kitchens & F&B Labs',
    'Clinical & Paramedical Skill Labs',
    'Alagappa · Lingaya · BEST · BSS Affiliated',
    'IET & Placement Support',
  ],
};

export const PLACEMENT_HIGHLIGHTS = [
  {
    icon: 'Building2',
    title: '20+ Recruiting Partners',
    desc: 'Structured hospitality and healthcare tie-ups supporting student IET, OJT, and final campus interviews.',
  },
  {
    icon: 'Globe2',
    title: 'Domestic & Global Tracks',
    desc: 'Guided opportunities across regional multi-speciality hospitals, diagnostic labs, star hotels, and overseas properties.',
  },
  {
    icon: 'UserCheck',
    title: 'Interview & Grooming Cell',
    desc: 'Mock trade tests, resume formatting, hospitality grooming workshops, and communication coaching.',
  },
];

// Flush 4x3 = 12-cell bento layout (4 + 1 + 1 + 2 + 2 + 2)
export const GALLERY_TILES = [
  {
    id: 'g1',
    title: 'Simulation Lab',
    caption: 'Hospital bedside ward & nursing station training facility',
    spanClass: 'lg:col-span-2 lg:row-span-2',
    aspectClass: 'aspect-[4/3] lg:aspect-auto lg:h-full',
    image: IMAGES.gallery1.src,
    alt: IMAGES.gallery1.alt,
    width: IMAGES.gallery1.width,
    height: IMAGES.gallery1.height,
  },
  {
    id: 'g2',
    title: 'Kitchen & Training Restaurant',
    caption: 'Commercial stainless-steel cookery & dining hall',
    spanClass: 'lg:col-span-1 lg:row-span-1',
    aspectClass: 'aspect-[4/3] lg:aspect-auto lg:h-full',
    image: IMAGES.gallery2.src,
    alt: IMAGES.gallery2.alt,
    width: IMAGES.gallery2.width,
    height: IMAGES.gallery2.height,
  },
  {
    id: 'g3',
    title: 'Paramedical Skill Lab',
    caption: 'Diagnostic microscopy & clinical analyser workbench',
    spanClass: 'lg:col-span-1 lg:row-span-1',
    aspectClass: 'aspect-[4/3] lg:aspect-auto lg:h-full',
    image: IMAGES.gallery3.src,
    alt: IMAGES.gallery3.alt,
    width: IMAGES.gallery3.width,
    height: IMAGES.gallery3.height,
  },
  {
    id: 'g4',
    title: 'Library',
    caption: 'Reference reading hall with culinary, healthcare & exam texts',
    spanClass: 'lg:col-span-2 lg:row-span-1',
    aspectClass: 'aspect-[16/9] lg:aspect-auto lg:h-full',
    image: IMAGES.gallery4.src,
    alt: IMAGES.gallery4.alt,
    width: IMAGES.gallery4.width,
    height: IMAGES.gallery4.height,
  },
  {
    id: 'g5',
    title: 'Hostel',
    caption: 'Supervised residential rooms for outstation learners',
    spanClass: 'lg:col-span-2 lg:row-span-1',
    aspectClass: 'aspect-[16/9] lg:aspect-auto lg:h-full',
    image: IMAGES.gallery5.src,
    alt: IMAGES.gallery5.alt,
    width: IMAGES.gallery5.width,
    height: IMAGES.gallery5.height,
  },
  {
    id: 'g6',
    title: 'Campus Events',
    caption: 'Annual food festival, seminars & graduation celebrations',
    spanClass: 'lg:col-span-2 lg:row-span-1',
    aspectClass: 'aspect-[16/9] lg:aspect-auto lg:h-full',
    image: IMAGES.gallery6.src,
    alt: IMAGES.gallery6.alt,
    width: IMAGES.gallery6.width,
    height: IMAGES.gallery6.height,
  },
];

export const ENQUIRY_SIDE = {
  counsellor: {
    name: 'Admissions Desk',
    role: 'Oscar Institute · Kovilpatti',
  },
  steps: [
    { num: '1', label: 'Enquire Online' },
    { num: '2', label: 'Career Counselling' },
    { num: '3', label: 'Direct Admission' },
  ],
  ticks: [
    'All courses are affiliated and approved by Universities or Statutory Departments',
    'Eligibility confirmed during counselling with faculty guidance',
    'Dedicated Industrial Exposure Training & placement briefing for parents',
  ],
};

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'What are the eligibility criteria for Catering and Paramedical courses?',
    answer:
      'Eligibility confirmed during counselling based on the selected degree or diploma programme and university/statutory board norms. Visit our Kovilpatti admissions desk or request a callback for personal guidance.',
  },
  {
    id: 'faq-2',
    question: 'Are the courses recognised and what certificates are awarded?',
    answer:
      'All courses are affiliated and approved by Universities or Statutory Departments (such as Alagappa, Lingaya, BEST, and BSS programmes). Graduating trainees receive recognised certificates alongside practical IET/OJT experience credentials.',
  },
  {
    id: 'faq-3',
    question: 'What is the fee refund and cancellation policy?',
    answer:
      'Fees once paid are non-refundable. Prospective students and parents are encouraged to attend a counselling session and review all course details prior to admission payment.',
  },
  {
    id: 'faq-4',
    question: 'Is hostel accommodation available for outstation students?',
    answer:
      'Yes, residential hostel facilities can be arranged for outstation learners. Room availability and requirements are discussed during admission counselling.',
  },
  {
    id: 'faq-5',
    question: 'How does placement and Industrial Exposure Training (IET) work?',
    answer:
      'Hospitality students complete guided IET rotations in partner hotels and resorts, while paramedical trainees undergo supervised hospital and diagnostic lab OJT. Our placement cell supports domestic and overseas career drives.',
  },
  {
    id: 'faq-6',
    question: 'What are the attendance expectations for practicals and exams?',
    answer:
      'Students must maintain consistent theory, simulation lab, and practical attendance as required by the affiliating university or statutory board to qualify for examinations.',
  },
  {
    id: 'faq-7',
    question: 'Which documents should I bring at the time of admission?',
    answer:
      'Bring your academic mark sheets, Transfer Certificate, Aadhaar / valid government ID proof, and recent passport-size photographs.',
  },
];

export const ERP_PORTAL_TABS = [
  { id: 'staff', label: 'Staff Portal', active: true },
  { id: 'student', label: 'Student Portal (coming soon)', active: false },
  { id: 'parent', label: 'Parent Portal (coming soon)', active: false },
];

export const ERP_QUICK_ACCESS = [
  { label: 'Fee Payment', href: '#erp-portal' },
  { label: 'Exam Results', href: '#erp-portal' },
  { label: 'Timetable', href: '#erp-portal' },
  { label: 'Attendance', href: '#erp-portal' },
  { label: 'Downloads', href: '#erp-portal' },
];

export const ERP_PORTAL_ROLES = [
  { id: 'owner', role: 'Owner', icon: 'Crown', accent: 'brand', description: 'Institute oversight, executive approvals, budgets & KPI decisions.' },
  { id: 'head', role: 'Branch Head', icon: 'Building2', accent: 'navy', description: 'Daily campus academics, staff attendance, rent & approvals.' },
  { id: 'admin', role: 'Admin Office', icon: 'ClipboardList', accent: 'teal', description: 'Admissions leads, academic records & student ID cards.' },
  { id: 'accountant', role: 'Accountant', icon: 'IndianRupee', accent: 'gold', description: 'Fee receipts, daily cash reconciliation & branch expenses.' },
  { id: 'teacher', role: 'Teaching Staff', icon: 'BookOpenCheck', accent: 'emerald', description: 'Class timetable, syllabus units, practical proofs & tasks.' },
];

export const INDIAN_STATES = [
  'Tamil Nadu',
  'Karnataka',
  'Kerala',
  'Andhra Pradesh',
  'Telangana',
  'Puducherry',
  'Other',
];
