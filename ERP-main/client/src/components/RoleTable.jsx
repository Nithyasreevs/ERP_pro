import RoleStatus, { getRoleStatusVariant } from './RoleStatus.jsx';

export default function RoleTable({ headings, rows, emptyMessage = 'No records found.' }) {
  return (
    <div className="role-table-wrap">
      <table className="role-data-table">
        <thead><tr>{headings.map((heading) => <th key={heading}>{heading}</th>)}</tr></thead>
        <tbody>
          {rows.length ? rows.map((row, index) => (
            <tr key={index}>{headings.map((heading, cellIndex) => {
              const cell = row[cellIndex] ?? '';
              const variant = typeof cell === 'string' ? getRoleStatusVariant(cell, heading) : null;
              return <td key={cellIndex}>{variant ? <RoleStatus value={cell} variant={variant} /> : cell}</td>;
            })}</tr>
          )) : <tr><td colSpan={headings.length} className="role-empty-cell">{emptyMessage}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
