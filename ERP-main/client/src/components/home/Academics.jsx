import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Building2,
  Clock,
  FlaskConical,
  GraduationCap,
  PhoneCall,
  Stethoscope,
  Utensils,
} from 'lucide-react';
import { ACTIVE_BRAND } from '../../config/brand';
import './Academics.css';

const STATS = [
  {
    id: 'schools',
    icon: Building2,
    target: 2,
    suffix: '',
    label: 'Schools',
    detail: 'Hotel Management and Paramedical',
  },
  {
    id: 'programmes',
    icon: BookOpen,
    target: 6,
    suffix: '',
    label: 'Programmes',
    detail: 'Degree, Diploma and Craft courses',
  },
  {
    id: 'training',
    icon: FlaskConical,
    target: 100,
    suffix: '%',
    label: 'Practical Training',
    detail: 'Labs, kitchens and internships',
  },
];

// Editable array of courses grouped by school
const COURSES = [
  {
    slug: 'bsc-catering',
    school: 'Hotel Management',
    name: 'B.Sc - Catering and Hotel Administration',
    duration: '3 Years · 6 Semesters',
    eligibility: 'Eligibility: 12th',
  },
  {
    slug: 'diploma-catering-hotel-admin',
    school: 'Hotel Management',
    name: 'Diploma - Catering and Hotel Administration',
    duration: '3 Years · 6 Semesters',
    eligibility: 'Eligibility: 12th',
  },
  {
    slug: 'diploma-hotel-mgmt-catering-science',
    school: 'Hotel Management',
    name: 'Diploma - Hotel Management and Catering Science',
    duration: '2 Years · 4 Semesters',
    eligibility: 'Eligibility: 10th',
  },
  {
    slug: 'craft-food-production',
    school: 'Hotel Management',
    name: 'Craft Course in Food Production',
    duration: '1 Year',
    eligibility: 'Eligibility: 10th / 12th / Any degree',
  },
  {
    slug: 'diploma-medical-lab-technician',
    school: 'Paramedical',
    name: 'Diploma in Medical Lab Technician (DMLT)',
    duration: '2 Years · 4 Semesters',
    eligibility: 'Eligibility: 10th',
  },
  {
    slug: 'diploma-patient-care-management',
    school: 'Paramedical',
    name: 'Diploma in Patient Care Management (DPCM)',
    duration: '2 Years · 4 Semesters',
    eligibility: 'Eligibility: 10th',
  },
];

export default function Academics() {
  const sectionRef = useRef(null);
  const [entered, setEntered] = useState(false);
  const [counts, setCounts] = useState(() => STATS.map(() => 0));

  const hotelCourses = COURSES.filter((course) => course.school === 'Hotel Management');
  const paramedicalCourses = COURSES.filter((course) => course.school === 'Paramedical');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setEntered(true);
      setCounts(STATS.map((s) => s.target));
      return undefined;
    }

    let frameId = null;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setEntered(true);
          const duration = 1200;
          const start = performance.now();

          const tick = (now) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - (1 - progress) ** 3;
            setCounts(STATS.map((stat) => Math.round(eased * stat.target)));
            if (progress < 1) {
              frameId = requestAnimationFrame(tick);
            }
          };

          frameId = requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  const handleScrollToCounselling = () => {
    const target =
      document.getElementById('enquiry') ||
      document.getElementById('contact') ||
      document.getElementById('admission-contacts');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="academics"
      className="academics-section"
      aria-labelledby="academics-heading"
    >
      <div className="academics-container">
        <div
          className={`academics-reveal ${entered ? 'is-entered' : ''}`}
          style={{ '--reveal-delay': '0ms' }}
        >
          <div className="academics-title-wrap">
            <h2 id="academics-heading" className="academics-title">
              ACADEMICS
            </h2>
            <span className="academics-title-line" aria-hidden="true" />
            <p className="academics-lead">
              Career-focused degree and diploma programmes with practical training and industry
              internships.
            </p>
          </div>
        </div>

        <div className="academics-stats-grid">
          {STATS.map((stat, index) => {
            const IconComp = stat.icon;
            return (
              <div
                key={stat.id}
                className={`academics-reveal academics-stat-reveal ${entered ? 'is-entered' : ''}`}
                style={{ '--reveal-delay': `${(index + 1) * 80}ms` }}
              >
                <div className="academics-stat-box" tabIndex={0}>
                  <span className="academics-stat-badge" aria-hidden="true">
                    <IconComp className="academics-stat-svg" />
                  </span>
                  <div className="academics-stat-copy">
                    <span className="academics-stat-value">
                      {counts[index]}
                      {stat.suffix}
                    </span>
                    <span className="academics-stat-label">{stat.label}</span>
                    <span className="academics-stat-detail">{stat.detail}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="academics-groups-grid">
          {/* Hotel Management Column */}
          <div className="academics-group is-hotel">
            <div className="academics-group-header">
              <span className="academics-group-icon" aria-hidden="true">
                <Utensils size={16} />
              </span>
              <h3 className="academics-group-heading">Hotel Management</h3>
              <span className="academics-group-count">
                {hotelCourses.length} courses
              </span>
            </div>

            <div className="academics-course-list">
              {hotelCourses.map((course, index) => (
                <div
                  key={course.slug}
                  className={`academics-reveal ${entered ? 'is-entered' : ''}`}
                  style={{ '--reveal-delay': `${240 + index * 60}ms` }}
                >
                  <Link to={`/courses/${course.slug}`} className="academics-course-row is-hotel">
                    <div className="academics-course-info">
                      <span className="academics-course-name">{course.name}</span>
                      <div className="academics-course-chips">
                        <span className="academics-chip academics-chip--duration">
                          <Clock size={13} aria-hidden="true" />
                          <span>{course.duration}</span>
                        </span>
                        <span className="academics-chip academics-chip--eligibility">
                          <GraduationCap size={14} aria-hidden="true" />
                          <span>{course.eligibility}</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Paramedical Column + Counselling CTA Card */}
          <div className="academics-group is-paramedical">
            <div className="academics-group-header">
              <span className="academics-group-icon" aria-hidden="true">
                <Stethoscope size={16} />
              </span>
              <h3 className="academics-group-heading">Paramedical</h3>
              <span className="academics-group-count">
                {paramedicalCourses.length} courses
              </span>
            </div>

            <div className="academics-course-list academics-course-list--stretch">
              {paramedicalCourses.map((course, index) => (
                <div
                  key={course.slug}
                  className={`academics-reveal ${entered ? 'is-entered' : ''}`}
                  style={{ '--reveal-delay': `${240 + (hotelCourses.length + index) * 60}ms` }}
                >
                  <Link
                    to={`/courses/${course.slug}`}
                    className="academics-course-row is-paramedical"
                  >
                    <div className="academics-course-info">
                      <span className="academics-course-name">{course.name}</span>
                      <div className="academics-course-chips">
                        <span className="academics-chip academics-chip--duration">
                          <Clock size={13} aria-hidden="true" />
                          <span>{course.duration}</span>
                        </span>
                        <span className="academics-chip academics-chip--eligibility">
                          <GraduationCap size={14} aria-hidden="true" />
                          <span>{course.eligibility}</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}

              <div
                className={`academics-reveal academics-cta-reveal ${entered ? 'is-entered' : ''}`}
                style={{
                  '--reveal-delay': `${240 + (hotelCourses.length + paramedicalCourses.length) * 60}ms`,
                }}
              >
                <div className="academics-cta-card">
                  <GraduationCap className="academics-cta-watermark" aria-hidden="true" />
                  <div className="academics-cta-content">
                    <h4 className="academics-cta-title">Not sure which course fits you?</h4>
                    <p className="academics-cta-text">
                      Talk to our counsellors for free guidance based on your 10th or 12th marks.
                    </p>
                    <div className="academics-cta-actions">
                      <button
                        type="button"
                        onClick={handleScrollToCounselling}
                        className="academics-cta-primary"
                      >
                        Get free counselling
                      </button>
                      <a
                        href={`tel:${ACTIVE_BRAND.phone.replace(/\s+/g, '')}`}
                        className="academics-cta-secondary"
                      >
                        <PhoneCall size={14} aria-hidden="true" />
                        <span>Call us</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
