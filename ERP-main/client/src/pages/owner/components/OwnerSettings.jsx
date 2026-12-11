import { useState } from 'react';
import OwnerTable from './OwnerTable.jsx';
import RoleActionDialog from '../../../components/RoleActionDialog.jsx';

const initialBranches = ['Vellore', 'Branch B', 'Branch C', 'Branch D'];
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

export default function OwnerSettings({ onNotice }) {
  const [branches, setBranches] = useState(initialBranches);
  const [policy, setPolicy] = useState(initialPolicy);
  const [dialog, setDialog] = useState(null);
  const branchFields = branches.map((name, index) => ({
    name: `branch${index + 1}`,
    label: `Branch ${index + 1}`,
    value: name,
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

  return <>
    <div className="role-content-grid">
      <section className="role-content-card">
        <h2>Branches</h2>
        <OwnerTable headings={['NAME']} rows={branches.map((name) => [name])} />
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
      <h2>Demo data</h2>
      <p>Restore the sample branch names and policy values shown on this settings page.</p>
      <button className="role-action-button" onClick={() => setDialog({ kind: 'reset' })}>Reset to sample data</button>
    </section>
    {dialog?.kind === 'branches' && <RoleActionDialog title="Rename branches" fields={branchFields} submitLabel="Save names" onClose={() => setDialog(null)} onSubmit={(values) => {
      const next = branches.map((_, index) => values[`branch${index + 1}`].trim());
      if (next.some((name) => !name) || new Set(next.map((name) => name.toLowerCase())).size !== next.length) return 'Branch names must be non-empty and unique.';
      setBranches(next);
      onNotice('Branch names updated in this session.');
    }} />}
    {dialog?.kind === 'policy' && <RoleActionDialog title="Edit policy" fields={currentPolicyFields} submitLabel="Save policy" onClose={() => setDialog(null)} onSubmit={(values) => {
      const next = Object.fromEntries(policyFields.map(([name]) => [name, Number(values[name])]));
      if (Object.values(next).some((value) => !Number.isFinite(value) || value < 0)) return 'Enter non-negative numbers for every policy value.';
      setPolicy(next);
      onNotice('Policy updated in this session.');
    }} />}
    {dialog?.kind === 'reset' && <RoleActionDialog title="Reset sample settings?" fields={[{ name: 'resetNote', type: 'note', value: 'This restores the sample branch names and policy values on this page. Other role data is unchanged.' }]} submitLabel="Reset settings" onClose={() => setDialog(null)} onSubmit={() => {
      setBranches(initialBranches);
      setPolicy(initialPolicy);
      onNotice('Sample settings restored.');
    }} />}
  </>;
}
