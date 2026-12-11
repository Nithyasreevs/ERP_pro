import OwnerTable from './OwnerTable.jsx';

export default function OwnerSop() {
  return <>
    <section className="role-content-card"><h2>SOP rules the system checks</h2><OwnerTable headings={['RULE', 'FINE', 'ACTIVE']} rows={[
      ['Class status not updated within 24 hours of its date', '₹200', 'Yes'], ['Class marked Done without attendance entered', '₹100', 'Yes'], ['Assigned task overdue by more than 3 days', '₹50', 'Yes'], ['Practicals past their due date without photo proof', '₹300', 'Yes'], ['Weekly assignment plan not updated for the previous week', '₹100', 'Yes'], ['Marketing staff: no GPS check-in by 11:00 AM on a working day', '₹100', 'Yes'],
    ]} /><p className="role-page-note">Fines are proposed automatically, but a branch head must approve each one. Monthly fines per person are capped at 5% of salary. Disputed fines must be resolved within 24 hours.</p></section>
    <section className="role-content-card"><h2>Fines ledger</h2><OwnerTable headings={['DATE', 'STAFF', 'BRANCH', 'REASON', 'FINE', 'STATUS', 'REVIEW']} rows={[
      ['5 Dec 2026', 'Suresh Babu', 'Vellore', 'Attendance not entered', '₹100', 'Approved', 'View details'], ['8 Dec 2026', 'Meena Selvam', 'Vellore', 'No GPS check-in by 11:00 AM', '₹100', 'Under review', 'Approve / waive'],
    ]} /></section>
  </>;
}
