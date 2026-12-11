import MarketingTable from './MarketingTable.jsx';
import MarketingMetric from './MarketingMetric.jsx';

export default function MarketingOverview({ campus }) {
  return <>
    <div className="role-page-heading"><div><h1>Marketing desk</h1><p>{campus} · Friday, 11 Dec 2026</p></div></div>
    <div className="role-stat-grid"><MarketingMetric title="FOLLOW-UPS DUE" value="3" note="Enquiries to call today" tone="gold" /><MarketingMetric title="ADMISSIONS THIS MONTH" value="1 / 4" note="8 new enquiries" tone="green" /><MarketingMetric title="TASKS DUE SOON" value="3" note="Assigned work" /><MarketingMetric title="OPEN ISSUES" value="2" note="In this branch" tone="red" /></div>
    <div className="role-content-grid"><section className="role-content-card"><h2>Upcoming exams & university work</h2><MarketingTable headings={['ITEM', 'DATE', 'STATUS']} rows={[
      ['University exam form submission', '14 Dec 2026', 'Pending docs'], ['Internal assessment – Term 2', '19 Dec 2026', 'Upcoming'], ['University practical exam', '5 Jan 2027', 'Upcoming'], ['Affiliation renewal documents', '21 Dec 2026', 'Pending docs'],
    ]} /></section><section className="role-content-card"><h2>Follow-ups due</h2><MarketingTable headings={['NAME', 'COURSE', 'DUE']} rows={[
      ['Arun Kumar', 'BSc Catering', 'Today'], ['Divya Devi', 'Diploma in Catering', 'Today'], ['Karthik Raj', 'Diploma in Medical Lab Technology', 'Today'],
    ]} /></section></div>
  </>;
}
