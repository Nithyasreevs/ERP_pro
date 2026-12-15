// Displays live branch and staff summaries returned by the Owner API.
import { useEffect, useState } from 'react';
import { apiRequest } from '../../../api/client.js';
import OwnerMetric from './OwnerMetric.jsx';
import OwnerTable from './OwnerTable.jsx';

export default function OwnerLiveOverview({ branchId, branch }) {
  const [state, setState] = useState({ loading: true, error: '', summary: null });
  useEffect(() => {
    let active = true;
    apiRequest('/owner/summary').then(({ summary }) => { if (active) setState({ loading: false, error: '', summary }); })
      .catch((error) => { if (active) setState({ loading: false, error: error.message, summary: null }); });
    return () => { active = false; };
  }, []);
  if (state.loading) return <section className="role-content-card" aria-live="polite">Loading live owner summary…</section>;
  if (state.error) return <section className="role-content-card" role="alert">Could not load owner summary: {state.error}</section>;
  const branches = state.summary.branches.filter((item) => !branchId || item.id === branchId);
  const staffCount = branches.reduce((total, item) => total + item.staffCount, 0);
  const recentAudit = state.summary.recentAudit.filter((item) => !branchId || item.branch?.id === branchId);
  return <>
    <div className="role-welcome"><div><span>Hello, {state.summary.staffCount >= 0 ? 'Owner' : 'Owner'}</span><h1>Owner overview</h1><p>Live branch and staff data from MySQL for {branch}.</p></div></div>
    <div className="role-stat-grid"><OwnerMetric icon="⌂" label="Active branches" value={branches.length} detail="Connected to MySQL" color="green" /><OwnerMetric icon="♙" label="Active staff" value={staffCount} detail="Across selected branches" color="blue" /></div>
    <section className="role-content-card"><h2>Branch pulse</h2><OwnerTable headings={['BRANCH', 'CODE', 'ACTIVE STAFF', 'BRANCH HEADS', 'ADMIN', 'ACCOUNTANTS', 'TEACHERS']} rows={branches.map((item) => [item.name, item.code, item.staffCount, item.roleCounts.HEAD || 0, item.roleCounts.ADMIN || 0, item.roleCounts.ACCOUNTANT || 0, item.roleCounts.TEACHER || 0])} /></section>
    <section className="role-content-card"><h2>Recent activity</h2><OwnerTable headings={['WHEN', 'WHO', 'ACTION']} rows={recentAudit.map((item) => [new Date(item.createdAt).toLocaleString(), item.user?.name || 'System', `${item.action} · ${item.entity}`])} /></section>
    {!branches.length && <section className="role-content-card"><p>No active branch records found.</p></section>}
  </>;
}
