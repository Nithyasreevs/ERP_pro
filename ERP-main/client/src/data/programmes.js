import { IMAGES } from './images';

/**
 * Verified Course Catalog (Rule 2e).
 * Optional `eligibility` field: leave empty when unconfirmed so UI defaults cleanly
 * or hides unverified cut-offs.
 */
export const PROGRAMMES = [
  {
    id: 'c1',
    name: 'BSc Catering',
    shortLabel: 'BSc Catering (3 Yrs)',
    department: 'Hotel Management',
    duration: '3 Years',
    eligibility: '', // Client to confirm exact eligibility criteria; leaves card neutral
    universities: ['Alagappa', 'Lingaya', 'BEST'],
    highlights: 'Culinary arts, F&B service, front office, accommodation operations, and star-hotel IET.',
    image: IMAGES.course1.src,
    alt: IMAGES.course1.alt,
    width: IMAGES.course1.width,
    height: IMAGES.course1.height,
  },
  {
    id: 'c2',
    name: 'Diploma in Catering',
    shortLabel: 'Dip. in Catering (2 Yrs)',
    department: 'Hotel Management',
    duration: '2 Years',
    eligibility: '', // Client to confirm
    universities: ['BSS'],
    highlights: 'Commercial cookery, bakery craft, banquet service, and supervised hospitality exposure.',
    image: IMAGES.course2.src,
    alt: IMAGES.course2.alt,
    width: IMAGES.course2.width,
    height: IMAGES.course2.height,
  },
  {
    id: 'c3',
    name: 'Diploma in Medical Lab Technology',
    shortLabel: 'DMLT Lab Tech (2 Yrs)',
    department: 'Paramedical',
    duration: '2 Years',
    eligibility: '', // Client to confirm
    universities: ['BSS'],
    highlights: 'Clinical biochemistry, pathology, haematology specimen testing, and lab diagnostic methods.',
    image: IMAGES.course3.src,
    alt: IMAGES.course3.alt,
    width: IMAGES.course3.width,
    height: IMAGES.course3.height,
  },
  {
    id: 'c4',
    name: 'Diploma in Health Care Assistant',
    shortLabel: 'DHCA Care Asst. (2 Yrs)',
    department: 'Paramedical',
    duration: '2 Years',
    eligibility: '', // Client to confirm
    universities: ['BSS'],
    highlights: 'Bedside patient care, vitals monitoring, ward assistance, and hospital clinical rotations.',
    image: IMAGES.course4.src,
    alt: IMAGES.course4.alt,
    width: IMAGES.course4.width,
    height: IMAGES.course4.height,
  },
];
