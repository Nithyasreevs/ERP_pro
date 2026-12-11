import RoleTable from '../../../components/RoleTable.jsx';

export default function MarketingTable({ headings, rows, emptyMessage = 'No records found.' }) {
  return <RoleTable headings={headings} rows={rows} emptyMessage={emptyMessage} />;
}
