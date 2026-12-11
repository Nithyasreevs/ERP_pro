import heroVolleyball from '../../Images/Landing page/Sunny Campus Volleyball Match.png';
import heroBuilding1 from '../../Images/Landing page/OSCAR Institute Building Under Blue Skies.png';
import heroBuilding2 from '../../Images/Landing page/OSCAR Institute Building Under Blue Skies (2).png';

/**
 * Central catalog of every image served from /public/images and local client Images/.
 * Hero Slides use ONLY the 3 client Landing page photos:
 *  - hero1 <- Images/Landing page/Sunny Campus Volleyball Match.png
 *  - hero2 <- Images/Landing page/OSCAR Institute Building Under Blue Skies.png
 *  - hero3 <- Images/Landing page/OSCAR Institute Building Under Blue Skies (2).png
 */
export const IMAGES = {
  hero1: {
    src: heroVolleyball,
    alt: 'Students playing sunny campus volleyball match at Oscar Institute campus grounds',
    width: 1400,
    height: 788,
    purpose: 'Hero Slide 1 — Sunny Campus Volleyball Match',
  },
  hero2: {
    src: heroBuilding1,
    alt: 'Oscar Institute of Science and Management building under blue skies',
    width: 1400,
    height: 788,
    purpose: 'Hero Slide 2 — OSCAR Institute Building Under Blue Skies',
  },
  hero3: {
    src: heroBuilding2,
    alt: 'Oscar Institute of Science and Management campus building exterior view under blue skies',
    width: 1400,
    height: 788,
    purpose: 'Hero Slide 3 — OSCAR Institute Building Under Blue Skies (2)',
  },
  about1: {
    src: '/images/about-kitchen.jpg',
    alt: 'Chef instructor guiding catering students at practical culinary benches',
    width: 900,
    height: 675,
    purpose: 'About Collage Left — Commercial Culinary Training',
  },
  about2: {
    src: '/images/about-healthcare.jpg',
    alt: 'Healthcare trainees conducting clinical specimen tube diagnostic preparation',
    width: 900,
    height: 600,
    purpose: 'About Collage Top Right — Paramedical Diagnostics',
  },
  about3: {
    src: '/images/about-service.jpg',
    alt: 'Fine dining restaurant table service and hospitality presentation training',
    width: 900,
    height: 600,
    purpose: 'About Collage Bottom Right — Dining Service Practice',
  },
  course1: {
    src: '/images/course-bsc-catering.jpg',
    alt: 'BSc Catering culinary arts and chef knife-skills training',
    width: 800,
    height: 450,
    purpose: 'Course 1 — BSc Catering',
  },
  course2: {
    src: '/images/course-dip-catering.jpg',
    alt: 'Diploma in Catering artisan bakery and food production craft',
    width: 800,
    height: 450,
    purpose: 'Course 2 — Diploma in Catering',
  },
  course3: {
    src: '/images/course-dmlt.jpg',
    alt: 'Diploma in Medical Lab Technology diagnostic pipetting and specimen tray work',
    width: 800,
    height: 450,
    purpose: 'Course 3 — Diploma in Medical Lab Technology',
  },
  course4: {
    src: '/images/course-dhca.jpg',
    alt: 'Health Care Assistant reviewing bedside vitals with a patient',
    width: 800,
    height: 450,
    purpose: 'Course 4 — Diploma in Health Care Assistant',
  },
  gallery1: {
    src: '/images/gallery-simulation-ward.jpg',
    alt: 'Hospital bedside training ward with patient beds and privacy curtains',
    width: 900,
    height: 600,
    purpose: 'Gallery 1 — Simulation Lab',
  },
  gallery2: {
    src: '/images/gallery-kitchen.jpg',
    alt: 'Commercial culinary workspace and training restaurant preparation counter',
    width: 900,
    height: 600,
    purpose: 'Gallery 2 — Kitchen & Training Restaurant',
  },
  gallery3: {
    src: '/images/oscar-lab.avif',
    alt: 'Oscar Institute paramedical students practising with microscopes and lab centrifuges',
    width: 375,
    height: 250,
    purpose: 'Gallery 3 — Original Oscar Paramedical Skill Lab photo (lab.avif)',
  },
  gallery4: {
    src: '/images/gallery-library.jpg',
    alt: 'Bright academic library shelves and student reading tables',
    width: 900,
    height: 600,
    purpose: 'Gallery 4 — Library',
  },
  gallery5: {
    src: '/images/gallery-hostel.jpg',
    alt: 'Clean furnished student hostel room accommodation',
    width: 900,
    height: 600,
    purpose: 'Gallery 5 — Hostel',
  },
  gallery6: {
    src: '/images/gallery-events.jpg',
    alt: 'Campus auditorium hosting seminars and student gatherings',
    width: 900,
    height: 600,
    purpose: 'Gallery 6 — Campus Events',
  },
  campusBuilding: {
    src: '/images/oscar-campus.webp',
    alt: 'Oscar Institute of Science and Management Kovilpatti main campus building exterior',
    width: 250,
    height: 250,
    purpose: 'Visit Our Campus Card — Original Oscar College exterior (oscar clg.webp)',
  },
};
