import { FirstMonthRentInput } from '../logic/firstMonthRentCalculations';
interface Props { inputs: FirstMonthRentInput; setInputs: (v: FirstMonthRentInput) => void; }
export default function InputCard({ inputs, setInputs }: Props) {
    const u = (field: string, value: string) => setInputs({ ...inputs, [field]: ['monthlyRent', 'leaseStartDay', 'additionalFees'].includes(field) ? Number(value) : value });
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Adjust Your Estimate</h2>
        <div className="input-grid">
            <div className="input-group"><label>Monthly Rent ($)</label><input type="number" min="0" max="20000" value={inputs.monthlyRent} onChange={e => u('monthlyRent', e.target.value)} /></div>
            <div className="input-group"><label>Proration</label><select value={inputs.proration} onChange={e => u('proration', e.target.value)}><option value="full">Full Month</option><option value="partial">Partial Month (Prorated)</option></select></div>
            <div className="input-group"><label>Lease Start Day of Month</label><input type="number" min="1" max="28" value={inputs.leaseStartDay} onChange={e => u('leaseStartDay', e.target.value)} /></div>
            <div className="input-group"><label>Additional Upfront Fees ($)</label><input type="number" min="0" max="5000" value={inputs.additionalFees} onChange={e => u('additionalFees', e.target.value)} /></div>
        </div></div>);
}
