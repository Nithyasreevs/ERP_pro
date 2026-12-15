// Loads and persists branch and policy settings through owner APIs.
import { useEffect, useState } from 'react';
import OwnerTable from './OwnerTable.jsx';
import RoleActionDialog from '../../../components/RoleActionDialog.jsx';
import { apiRequest } from '../../../api/client.js';

const initialPolicy = {
  approvalLimit: 10000,
  fineCap: 5,
  disputeHours: 24,
  pfRate: 12,
  pfLimit: 15000,
  paidLeaves: 12,
  workingDays: 26,
  tier1Kpi: 85,
  tier1Raise: 10,
  tier2Kpi: 70,
  tier2Raise: 7,
  tier3Kpi: 55,
  tier3Raise: 4,
  topIncentive: 10,
  midIncentive: 5,
  perAdmission: 1000,
  targetBonus: 2000,
};

const policyFields = [
  ['approvalLimit', 'Branch head approval limit (₹)'],
  ['fineCap', 'Monthly fine cap (% of salary)'],
  ['disputeHours', 'Dispute window (hours)'],
  ['pfRate', 'PF rate (%)'],
  ['pfLimit', 'PF salary limit (₹)'],
  ['paidLeaves', 'Paid leaves per year'],
  ['workingDays', 'Working days per month'],
  ['tier1Kpi', 'Increment tier 1 minimum KPI'],
  ['tier1Raise', 'Increment tier 1 raise (%)'],
  ['tier2Kpi', 'Increment tier 2 minimum KPI'],
  ['tier2Raise', 'Increment tier 2 raise (%)'],
  ['tier3Kpi', 'Increment tier 3 minimum KPI'],
  ['tier3Raise', 'Increment tier 3 raise (%)'],
  ['topIncentive', 'Incentive at KPI 90+ (% of salary)'],
  ['midIncentive', 'Incentive at KPI 80+ (% of salary)'],
  ['perAdmission', 'Marketing amount per admission (₹)'],
  ['targetBonus', 'Marketing target bonus (₹)'],
];

export default function OwnerSettings({ onNotice, branches = [], onBranchesChange = () => {} }) {
  const [policy, setPolicy] = useState(initialPolicy);
  const [dialog, setDialog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    apiRequest('/settings').then(({ settings }) => {
      const values = Object.fromEntries(settings.map((item) => [item.key, item.value]));
      setPolicy((current) => ({
        ...current,
        approvalLimit: Math.round((values.headApprovalLimitPaise ?? 1000000) / 100),
        fineCap: values.fineCapPercent ?? 5,
        disputeHours: values.disputeHours ?? 24,
        pfRate: values.pfPercent ?? 12,
        pfLimit: Math.round((values.pfCeilingPaise ?? 1500000) / 100),
        paidLeaves: values.paidLeavesPerYear ?? 12,
        workingDays: values.workingDaysPerMonth ?? 26,
        tier1Kpi: values.incrementTiers?.[0]?.min ?? 85,
        tier1Raise: values.incrementTiers?.[0]?.pct ?? 10,
        tier2Kpi: values.incrementTiers?.[1]?.min ?? 70,
        tier2Raise: values.incrementTiers?.[1]?.pct ?? 7,
        tier3Kpi: values.incrementTiers?.[2]?.min ?? 55,
        tier3Raise: values.incrementTiers?.[2]?.pct ?? 4,
        perAdmission: Math.round((values.incentive?.perAdmissionPaise ?? 100000) / 100),
        targetBonus: Math.round((values.incentive?.bonusPaise ?? 200000) / 100),
      }));
    }).catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, []);
  const branchFields = branches.map((branch, index) => ({
    name: `branch${index + 1}`,
    label: `Branch ${index + 1}`,
    value: branch.name,
    required: true,
  }));
  const currentPolicyFields = policyFields.map(([name, label]) => ({
    name,
    label,
    type: 'number',
    min: 0,
    step: 1,
    required: true,
    value: String(policy[name]),
  }));
  const savePolicy = async (values) => {
    const next = Object.fromEntries(policyFields.map(([name]) => [name, Number(values[name])]));
    if (Object.values(next).some((value) => !Number.isFinite(value) || value < 0)) return 'Enter non-negative numbers for every policy value.';
    setSaving(true); setError('');
    const payloads = {
      headApprovalLimitPaise: next.approvalLimit * 100,
      fineCapPercent: next.fineCap,
      disputeHours: next.disputeHours,
      pfPercent: next.pfRate,
      pfCeilingPaise: next.pfLimit * 100,
      paidLeavesPerYear: next.paidLeaves,
      workingDaysPerMonth: next.workingDays,
      incrementTiers: [{ min: next.tier1Kpi, pct: next.tier1Raise }, { min: next.tier2Kpi, pct: next.tier2Raise }, { min: next.tier3Kpi, pct: next.tier3Raise }, { min: 0, pct: 0 }],
      incentive: { perAdmissionPaise: next.perAdmission * 100, bonusPaise: next.targetBonus * 100 },
    };
    try {
      for (const [key, value] of Object.entries(payloads)) await apiRequest(`/settings/${key}`, { method: 'PUT', body: JSON.stringify({ value }) });
      setPolicy(next); onNotice('Policy saved to the database.');
    } catch (err) { setError(err.message); return err.message; }
    finally { setSaving(false); }
  };
  const renameBranches = async (values) => {
    const names = branches.map((_, index) => values[`branch${index + 1}`].trim());
    if (names.some((name) => !name) || new Set(names.map((name) => name.toLowerCase())).size !== names.length) return 'Branch names must be non-empty and unique.';
    setSaving(true); setError('');
    try {
      const updated = await Promise.all(branches.map((item, index) => apiRequest(`/branches/${item.id}`, { method: 'PUT', body: JSON.stringify({ name: names[index] }) })));
      onBranchesChange(branches.map((item, index) => updated[index].branch)); onNotice('Branch names saved to the database.');
    } catch (err) { setError(err.message); return err.message; }
    finally { setSaving(false); }
  };

  if (loading) return <section className="role-content-card" aria-live="polite">Loading settings…</section>;

  return <>
    <div className="role-content-grid">
      <section className="role-content-card">
        <h2>Branches</h2>
        <OwnerTable headings={['NAME']} rows={branches.map((item) => [item.name])} />
        <button className="role-outline-button" onClick={() => setDialog({ kind: 'branches' })}>Rename branches</button>
      </section>
      <section className="role-content-card">
        <h2>Policy</h2>
        <p>Branch head approval limit: <b>₹{policy.approvalLimit.toLocaleString('en-IN')}</b></p>
        <p>Monthly fine cap per person: <b>{policy.fineCap}% of salary</b></p>
        <p>Dispute window: <b>{policy.disputeHours} hours</b></p>
        <p>PF: <b>{policy.pfRate}% on up to ₹{policy.pfLimit.toLocaleString('en-IN')}</b></p>
        <p>Paid leaves: <b>{policy.paidLeaves} days</b> · Working days per month: <b>{policy.workingDays}</b></p>
        <p>Increment tiers: <b>KPI {policy.tier1Kpi}+ → {policy.tier1Raise}%, {policy.tier2Kpi}+ → {policy.tier2Raise}%, {policy.tier3Kpi}+ → {policy.tier3Raise}%</b></p>
        <p>Incentive: <b>{policy.topIncentive}% for KPI 90+, {policy.midIncentive}% for KPI 80+, ₹{policy.perAdmission.toLocaleString('en-IN')} per admission and ₹{policy.targetBonus.toLocaleString('en-IN')} target bonus</b></p>
        <button className="role-outline-button" onClick={() => setDialog({ kind: 'policy' })}>Edit policy</button>
      </section>
    </div>
    <section className="role-content-card">
      <h2>Database status</h2>
      <p>Branch and policy settings shown here are loaded from MySQL.</p>
    </section>
    {dialog?.kind === 'branches' && <RoleActionDialog title="Rename branches" fields={branchFields} submitLabel={saving ? 'Saving…' : 'Save names'} onClose={() => setDialog(null)} onSubmit={renameBranches} />}
    {dialog?.kind === 'policy' && <RoleActionDialog title="Edit policy" fields={currentPolicyFields} submitLabel={saving ? 'Saving…' : 'Save policy'} onClose={() => setDialog(null)} onSubmit={savePolicy} />}
    {error && <div className="role-notice-box" role="alert">{error}</div>}
  </>;
}
