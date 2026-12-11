import { useEffect, useRef, useState } from 'react';
import MarketingTable from './components/MarketingTable.jsx';
import MarketingMetric from './components/MarketingMetric.jsx';
import MarketingFieldMap from './components/MarketingFieldMap.jsx';
import MarketingOverview from './components/MarketingOverview.jsx';
import RoleCalendar from '../../components/RoleCalendar.jsx';
import RoleActionDialog from '../../components/RoleActionDialog.jsx';
import RoleStatus from '../../components/RoleStatus.jsx';
import downloadCsv from '../../components/downloadCsv.js';

const campus = 'Vellore';
const marketingStudents = [
  { course: 'BSc Catering', fee: 60000, years: 3, count: 4, universities: ['Alagappa', 'Lingaya', 'BEST'] },
  { course: 'Diploma in Catering', fee: 48000, years: 2, count: 5, universities: ['BSS'] },
  { course: 'Diploma in Medical Lab Technology', fee: 32000, years: 2, count: 5, universities: ['BSS'] },
  { course: 'Diploma in Health Care Assistant', fee: 32000, years: 2, count: 5, universities: ['BSS'] },
];
const marketingStudentNames = ['Arun Kumar', 'Divya Devi', 'Karthik Raj', 'Meena Selvam', 'Suresh Babu', 'Ravi Murugan', 'Anitha Nair', 'Gokul Krishnan', 'Priya Devi', 'Naveen Pillai', 'Lakshmi Raj', 'Vignesh Subramani'];
function seedMarketingStudents() {
  let sequence = 0;
  return marketingStudents.flatMap((spec, courseIndex) => Array.from({ length: spec.years * spec.count }, (_, i) => {
    const year = Math.floor(i / spec.count) + 1;
    const university = spec.universities[(i + 3) % spec.universities.length];
    const paid = Math.round((spec.fee * [0.7, 0.45, 0.85, 0.6][(i + courseIndex) % 4]) / 100) * 100;
    const overdue = sequence % 7 === 0;
    const due = overdue ? Math.round((spec.fee - paid) / 500) * 500 : 0;
    const row = [`S${1000 + sequence + 1}`, `${marketingStudentNames[sequence % marketingStudentNames.length]} · 900000${String(1000 + sequence).padStart(4, '0')}`, `${spec.course} · Year ${year} · ${university} · ${campus}`, `₹${paid.toLocaleString('en-IN')} of ₹${spec.fee.toLocaleString('en-IN')}`, due ? `Overdue ₹${due.toLocaleString('en-IN')}` : 'Up to date', 'Open'];
    sequence += 1;
    return row;
  }));
}
const leadStages = ['New', 'New', 'Follow-up', 'Follow-up', 'Visited', 'Admitted', 'Lost', 'Follow-up'];
const leadNames = ['Arun Kumar', 'Divya Devi', 'Karthik Raj', 'Meena Selvam', 'Suresh Babu', 'Ravi Murugan', 'Anitha Nair', 'Gokul Krishnan'];
const leadCourses = ['BSc Catering', 'Diploma in Catering', 'Diploma in Medical Lab Technology', 'Diploma in Health Care Assistant'];
const leadSources = ['Walk-in', 'Instagram', 'School visit', 'Referral', 'Newspaper', 'Google'];
function seedMarketingLeads() {
  return leadStages.map((status, i) => [`${leadNames[i]} · 900000${String(2000 + i).padStart(4, '0')} · ${leadSources[i % leadSources.length]}`, leadCourses[i % leadCourses.length], `Meena Selvam · ${campus}`, status, ['Today', '12 Dec 2026', 'Today', '13 Dec 2026', '15 Dec 2026', '—', '—', 'Today'][i], ['Admitted', 'Lost'].includes(status) ? '—' : 'Followed up']);
}
const records = {
  students: ['Students', 'Student records visible to your branch office.', ['ID', 'STUDENT / PHONE', 'COURSE / YEAR / UNIVERSITY / BRANCH', 'COURSE FEE THIS YEAR', 'DUES', 'ACTION'], seedMarketingStudents()],
  kpi: ['My KPI & incentive', 'Your monthly performance breakdown, incentive and admission target.', ['PERFORMANCE AREA', 'RESULT', 'WEIGHT', 'POINTS'], [
    ['Enquiry follow-ups completed', '88%', '25', '22'], ['Admissions conversion', '75%', '30', '22.5'], ['Field visits logged with GPS', '92%', '20', '18.4'], ['Tasks completed on time', '90%', '15', '13.5'], ['Attendance', '96%', '10', '9.6'],
  ]],
  leads: ['Admissions pipeline', 'Enquiries from first contact to admission. Marking a lead Admitted creates the student record.', ['ENQUIRY', 'COURSE', 'OWNER', 'STATUS', 'NEXT FOLLOW-UP', 'ACTION'], seedMarketingLeads()],
  field: ['Field team (GPS)', 'Live position of marketing staff and the visits they log. Staff are marked Live when their last ping is under 3 minutes old.', ['WHEN', 'STAFF', 'PLACE', 'PURPOSE', 'LOCATION'], [
    ['2 hours ago', 'Meena Selvam', 'Katpadi', 'School visit / counselling', '12.9716, 77.5946'], ['1 day ago', 'Meena Selvam', 'Gandhi Nagar', 'School visit / counselling', '12.9632, 77.6011'], ['2 days ago', 'Meena Selvam', 'Vellore education fair', 'School visit / counselling', '12.9588, 77.5814'],
  ]],
  practicals: ['Exams & university work', 'Upcoming exams and university paperwork for your branch.', ['ITEM', 'DATE', 'STATUS'], [
    ['University practical record submission', '14 Dec 2026', 'Pending docs'], ['B.Sc. Catering model examination', '16 Dec 2026', 'Upcoming'], ['DMLT internal assessment', '19 Dec 2026', 'Upcoming'],
  ]],
  calendar: ['Academic calendar', 'Academic classes and tasks scheduled in your branch.', ['WHEN', 'ACTIVITY', 'TYPE', 'STATUS'], [
    ['Today · 9:00 AM', 'Food Production practical', 'Class', 'Done'], ['Today · 1:30 PM', 'Front Office Operations', 'Class', 'Planned'], ['12 Dec · 10:00 AM', 'Mid-term assessment', 'Exam', 'Upcoming'],
  ]],
  issues: ['Internal issues', 'Branch issues, priority, age and status.', ['ISSUE', 'CATEGORY', 'PRIORITY', 'OPEN FOR', 'STATUS'], [
    ['Fire safety licence renewal', 'Compliance', 'Urgent', '18 days', 'Open'], ['Kitchen maintenance', 'Facilities', 'High', '2 days overdue', 'Open'], ['Projector repair', 'Equipment', 'Medium', '1 day', 'In progress'],
  ]],
  idcards: ['Student ID cards', 'Student card requests and printing status.', ['STUDENT', 'CARD STATUS', 'UPDATED'], [
    ['OSM24018 · Nivetha S', 'Print requested', '11 Dec 2026'], ['OSM24027 · Arun Kumar', 'Ready to issue', '10 Dec 2026'], ['OSM23042 · S. Fathima', 'Photo pending', '9 Dec 2026'],
  ]],
  tasks: ['To-do calendar', 'Tasks assigned to you, classes, follow-ups and leave.', ['TASK', 'CATEGORY', 'DUE DATE', 'PRIORITY', 'STATUS'], [
    ['Call interested enquiries', 'Marketing', '11 Dec 2026', 'High', 'Pending'], ['Submit school visit report', 'Marketing', '12 Dec 2026', 'Medium', 'In progress'], ['Update monthly admission target', 'Administrative', '15 Dec 2026', 'Medium', 'Pending'],
  ]],
  leave: ['Leave', 'Request leave. Your branch head approves it.', ['DATES', 'TYPE', 'REASON', 'STATUS'], [['18 Dec 2026', 'Casual (paid)', 'Personal appointment', 'Approved'], ['22 Dec 2026', 'Loss of pay', 'Family commitment', 'Pending']] ],
  requests: ['Needs & complaints', 'Raise a need or a complaint to head office or your branch head.', ['DATE', 'TYPE', 'SUBJECT', 'SENT TO', 'STATUS'], [['9 Dec 2026', 'Need', 'Printed admission brochures', 'Head office + branch head', 'Seen'], ['7 Dec 2026', 'Need', 'Travel advance for school visits', 'Branch head', 'Open']] ],
  sop: ['My fines', 'Review fine proposals and dispute a fine if it is a mistake.', ['DATE', 'REASON', 'FINE', 'STATUS'], [['8 Dec 2026', 'No GPS check-in by 11:00 AM', '₹500', 'Under review']] ],
  salary: ['My salary', 'Indicative salary after PF, fines and loss of pay.', ['PAY COMPONENT', 'AMOUNT'], [['Basic salary', '₹26,000'], ['Approved incentive', '₹4,000'], ['Gross', '₹30,000'], ['PF deduction', '−₹1,800'], ['Fines', '—'], ['Loss of pay', '—'], ['Net pay (indicative)', '₹28,200']] ],
  messages: ['Messages', 'Automatic messages queued for payment receipts, reminders and SOP notices.', ['WHEN', 'TYPE', 'TO', 'MESSAGE'], [['11 Dec 2026 · 11:42 AM', 'Admission update', 'Owner', 'New enquiry follow-up completed'], ['11 Dec 2026 · 10:18 AM', 'Fee reminder', 'Student', 'Course fee reminder sent'], ['10 Dec 2026 · 4:35 PM', 'SOP notice', 'Meena Selvam', 'Duty tracking reminder']] ],
};

export default function MarketingPages({ page }) {
  const [notice, setNotice] = useState('');
  const [query, setQuery] = useState('');
  const [fieldVisits, setFieldVisits] = useState(() => records.field[3]);
  const [fieldLogRows, setFieldLogRows] = useState([
    ['9 Dec 2026', 'Katpadi', '14', '3 students', '18 km', 'School visit / counselling'],
    ['4 Dec 2026', 'Gandhi Nagar', '9', '2 students', '26 km', 'School visit / counselling'],
  ]);
  const [tracking, setTracking] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [dialog, setDialog] = useState(null);
  const watchId = useRef(null);
  useEffect(() => {
    if (page !== 'field') setTracking(false);
    return () => {
      if (watchId.current !== null && navigator.geolocation) navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
    };
  }, [page]);
  const stopTracking = () => {
    if (watchId.current !== null && navigator.geolocation) navigator.geolocation.clearWatch(watchId.current);
    watchId.current = null;
    setTracking(false);
    setNotice('Duty tracking stopped on this device.');
  };
  const startTracking = () => {
    if (!navigator.geolocation) {
      setNotice('This browser does not provide GPS access.');
      return;
    }
    if (watchId.current !== null) return;
    watchId.current = navigator.geolocation.watchPosition((position) => {
      const location = { latitude: position.coords.latitude, longitude: position.coords.longitude, timestamp: Date.now() };
      setCurrentLocation(location);
      setTracking(true);
      setNotice(`GPS updated: ${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)}. Location is shown only in this browser session.`);
    }, (error) => {
      if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
      setTracking(false);
      setNotice(`GPS tracking failed: ${error.message}`);
    }, { enableHighAccuracy: true, maximumAge: 10000, timeout: 20000 });
    setTracking(true);
    setNotice('Waiting for browser location permission and GPS.');
  };
  const logVisit = async ({ place, purpose, studentsMet, detailsCollected, distance }) => {
    if (!place.trim()) return 'Enter the place visited.';
    const [studentCount, detailCount, distanceKm] = [studentsMet, detailsCollected, distance].map(Number);
    if ([studentCount, detailCount, distanceKm].some((value) => !Number.isFinite(value) || value < 0)) return 'Enter non-negative values for students and distance.';
    let location = null;
    if (navigator.geolocation) {
      location = await new Promise((resolve) => navigator.geolocation.getCurrentPosition(
        (position) => resolve({ latitude: position.coords.latitude, longitude: position.coords.longitude }),
        () => resolve(null),
        { enableHighAccuracy: true, maximumAge: 10000, timeout: 8000 },
      ));
    }
    const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    const coordinates = location ? `${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)}` : 'GPS unavailable';
    if (location) setCurrentLocation({ ...location, timestamp: Date.now() });
    setFieldVisits((current) => [[date, 'Meena Selvam', place.trim(), purpose, coordinates], ...current]);
    setFieldLogRows((current) => [[date, place.trim(), studentCount, `${detailCount} students`, `${distanceKm} km`, purpose], ...current]);
    setNotice(location ? 'Visit logged with GPS coordinates in this browser session.' : 'Visit logged without GPS; location permission was unavailable.');
  };
  if (page === 'overview') return <MarketingOverview campus={campus} />;
  if (page === 'calendar') return <RoleCalendar title="Academic calendar" description="Classes, academic tasks and marketing activities scheduled in your branch." events={[
    { date: '2026-12-11', time: '9:00 AM', title: 'Food Production practical · Vellore', category: 'Classes', status: 'Done', staff: 'Suresh Babu' },
    { date: '2026-12-11', time: '2:00 PM', title: 'Submit weekly assignment plan', category: 'Academic tasks', status: 'Due today', staff: 'Suresh Babu' },
    { date: '2026-12-12', time: '10:00 AM', title: 'Mid-term assessment', category: 'Academic tasks', status: 'Upcoming' },
    { date: '2026-12-14', time: '9:00 AM', title: 'University practical record submission', category: 'Academic tasks', status: 'Pending docs' },
  ]} people={['Arun Natarajan', 'Suresh Babu', 'Priya Murugan', 'Vignesh Raj']} />;
  if (page === 'tasks') return <RoleCalendar title="To-do calendar" description="One calendar for your assigned tasks, enquiry follow-ups, exams and approved leave." events={[
    { date: '2026-12-11', time: '9:00 AM', title: 'Call Arun Kumar · BSc Catering', category: 'Marketing tasks', status: 'Due today' },
    { date: '2026-12-11', time: '10:00 AM', title: 'Call Karthik Raj · Diploma in Medical Lab Technology', category: 'Marketing tasks', status: 'Due today' },
    { date: '2026-12-12', time: '10:00 AM', title: 'Collect student documents', category: 'Administrative tasks', status: 'Pending' },
    { date: '2026-12-15', time: '9:00 AM', title: 'Submit university exam form', category: 'Academic tasks', status: 'Pending' },
    { date: '2026-12-18', time: 'All day', title: 'Approved leave', category: 'Administrative tasks', status: 'Approved' },
  ]} />;
  const [title, subtitle, headings, baseRows] = records[page] || records.overview;
  const rows = page === 'field' ? fieldVisits : baseRows;
  const visible = rows.filter((row) => row.join(' ').toLowerCase().includes(query.toLowerCase()));
  const pageSubtitle = page === 'students' ? `${visible.length} students in view.` : subtitle;
  const visitFields = [
    { name: 'place', label: 'Place visited', required: true },
    { name: 'purpose', label: 'Purpose', type: 'select', options: ['School visit / counselling', 'Education fair', 'Parent meeting', 'Lead follow-up'] },
    { name: 'studentsMet', label: 'Students met', type: 'number', min: 0, required: true, value: '0' },
    { name: 'detailsCollected', label: 'Student details collected', type: 'number', min: 0, required: true, value: '0' },
    { name: 'distance', label: 'Distance covered (km)', type: 'number', min: 0, step: 0.1, required: true, value: '0' },
  ];
  return <>
    <div className="role-page-heading"><div><h1>{title}</h1><p>{pageSubtitle}</p></div><div className="role-page-actions">
      {['students', 'tasks', 'leave', 'requests'].includes(page) && <button className="role-action-button" onClick={() => setNotice('This action is shown as a UI preview.')}>{page === 'students' ? 'Admit a student' : page === 'tasks' ? 'Add a task' : page === 'leave' ? 'Request leave' : 'New need / complaint'}</button>}
      {page === 'issues' && <button className="role-action-button" onClick={() => setNotice('This action is shown as a UI preview.')}>Log an issue</button>}
      <button className="role-outline-button" onClick={() => downloadCsv(`${page}-records.csv`, headings, visible)}>Export CSV</button>
    </div></div>
    {page === 'field' && <><section className="role-content-card"><h2>My duty</h2><p>Location tracking is available only while this page is open. This preview keeps GPS coordinates in this browser session and does not send them to a server.</p><button className="role-action-button" onClick={tracking ? stopTracking : startTracking}>{tracking ? 'Stop duty tracking' : 'Start duty tracking'}</button> <button className="role-outline-button" onClick={() => setDialog({ kind: 'visit' })}>Log a visit here</button>{currentLocation && <p className="role-page-note">Last GPS position: {currentLocation.latitude.toFixed(5)}, {currentLocation.longitude.toFixed(5)}</p>}</section><div className="role-content-grid"><section className="role-content-card"><h2>Map</h2><MarketingFieldMap location={currentLocation} /><p className="role-page-note">Prototype map is schematic and does not plot geographic coordinates to scale.</p></section><section className="role-content-card"><h2>Team</h2><MarketingTable headings={['STAFF', 'STATUS', 'LOCATION']} rows={[
      ['Meena Selvam', tracking ? 'Live · just now' : currentLocation ? 'Last position captured' : 'No GPS position', currentLocation ? <a href={`https://maps.google.com/?q=${currentLocation.latitude},${currentLocation.longitude}`} target="_blank" rel="noreferrer">Open in Maps</a> : 'Unavailable'],
    ]} /></section></div><section className="role-content-card"><h2>Field visit log</h2><MarketingTable headings={['DATE', 'AREA VISITED', 'STUDENTS MET', 'DETAILS COLLECTED FROM', 'KM COVERED', 'PURPOSE / OUTCOME']} rows={fieldLogRows} /></section><section className="role-content-card"><h2>Recent visits</h2><MarketingTable headings={['WHEN', 'STAFF', 'PLACE', 'PURPOSE', 'LOCATION']} rows={visible} /></section></>}
    {page === 'leads' && <div className="role-stat-grid role-small-stat-grid"><MarketingMetric title="NEW" value="2" note="First contact" tone="blue" /><MarketingMetric title="FOLLOW-UP" value="3" note="Call or message due" tone="gold" /><MarketingMetric title="VISITED" value="1" note="Visit recorded" /><MarketingMetric title="ADMITTED" value="1" note="Admission completed" tone="green" /><MarketingMetric title="LOST" value="1" note="Closed enquiries" tone="red" /></div>}
    {page === 'kpi' && <div className="role-kpi-summary"><div><strong>81</strong><small>out of 100</small></div><section><small>Your performance this month</small><h2>Good · <RoleStatus value="On track" /></h2><p>Strongest area: enquiry follow-ups. Focus on admissions conversion to improve your incentive.</p><div className="role-kpi-chip-row"><span>Incentive this month <b>₹4,000</b></span><span>Suggested raise <b>—</b></span></div></section></div>}
    {page !== 'field' && <section className="role-content-card"><div className="role-table-toolbar"><label><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search records" /></label><span>{visible.length} records</span></div><MarketingTable headings={headings} rows={visible} /></section>}
    {dialog?.kind === 'visit' && <RoleActionDialog title="Log a visit" fields={visitFields} submitLabel="Log visit" onClose={() => setDialog(null)} onSubmit={logVisit} />}
    {notice && <div className="role-notice-box">{notice}</div>}
  </>;
}
