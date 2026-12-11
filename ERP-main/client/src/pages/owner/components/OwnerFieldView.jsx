import OwnerTable from './OwnerTable.jsx';

const team = [
  ['Meena Selvam', 'Vellore', 'Live · 2 minutes ago', '12.9716, 77.5946'],
  ['Naveen Babu', 'Branch B', 'Recently active · 12 minutes ago', '13.0358, 77.5970'],
  ['Nithya Murugan', 'Branch C', 'Recently active · 18 minutes ago', '12.9352, 77.6245'],
  ['Ajay Natarajan', 'Branch D', 'No signal yet', '12.9121, 77.5600'],
];

export default function OwnerFieldView({ branch }) {
  const visible = branch === 'All branches' ? team : team.filter((row) => row[1] === branch);
  return <>
    <div className="role-content-grid"><section className="role-content-card"><h2>Map</h2><svg className="role-owner-map" viewBox="0 0 640 360" role="img" aria-label="Branch and marketing staff locations"><rect width="640" height="360" rx="14" fill="#f6f9fc" />{[1,2,3,4,5,6,7].map((x) => <line key={`v${x}`} x1={x*80} y1="0" x2={x*80} y2="360" stroke="#e2e9f1" />)}{[1,2,3,4].map((y) => <line key={`h${y}`} x1="0" y1={y*72} x2="640" y2={y*72} stroke="#e2e9f1" />)}<path d="M90 282 C170 240 175 150 285 182 S420 215 520 80" fill="none" stroke="#c8d8ea" strokeWidth="5" strokeDasharray="10 9" />{[[130,250,'Vellore'],[310,170,'Branch B'],[400,205,'Branch C'],[510,70,'Branch D']].map(([x,y,label]) => <g key={label}><rect x={x-7} y={y-7} width="14" height="14" rx="3" fill="#c13237" /><text x={x+12} y={y+4}>{label}</text></g>)}<circle cx="210" cy="212" r="9" fill="#2a8c66" stroke="white" strokeWidth="3" /><text x="224" y="217">Meena</text></svg><p className="role-page-note">Prototype map plots coordinates only. A production build would use Google Maps or OpenStreetMap tiles.</p></section>
      <section className="role-content-card"><h2>Team</h2><OwnerTable headings={['STAFF', 'BRANCH', 'STATUS', 'LOCATION']} rows={visible} /></section></div>
    <section className="role-content-card"><h2>Field visit log</h2><p>Click a date to see students met, contact details and their progress.</p><OwnerTable headings={['DATE', 'AREA VISITED', 'CONTACT PERSON', 'PHONE', 'STUDENTS REACHED', 'OUTCOME']} rows={[
      ['8 Dec 2026', 'Govt Girls Higher Secondary School', 'Mrs. Lakshmi', '9840011223', '120', 'Seminar booked · Career talk on hotel management'], ['2 Dec 2026', 'St. Joseph Matriculation School', 'Mr. Daniel', '9840022334', '85', 'Follow-up · Principal asked for a brochure'], ['25 Nov 2026', 'Ramanujan Higher Secondary School', 'Mrs. Revathi', '9840033445', '150', 'Interested'],
    ]} /></section>
    <section className="role-content-card"><h2>Recent visits</h2><OwnerTable headings={['WHEN', 'STAFF', 'PLACE', 'PURPOSE', 'LOCATION']} rows={[
      ['2 hours ago', 'Meena Selvam', 'Govt Higher Secondary School', 'School visit / counselling', '12.9716, 77.5946'], ['1 day ago', 'Naveen Babu', 'St. Mary’s Matric School', 'School visit / counselling', '13.0358, 77.5970'], ['2 days ago', 'Nithya Murugan', 'Education fair stall', 'School visit / counselling', '12.9352, 77.6245'],
    ]} /></section>
  </>;
}
