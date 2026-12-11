import RoleTable from '../../../components/RoleTable.jsx';

export default function OwnerTable({ headings, rows, emptyMessage = 'No records found.' }) {
  return <RoleTable headings={headings} rows={rows} emptyMessage={emptyMessage} />;
}
