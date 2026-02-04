import { FirstMonthRentResult, FirstMonthRentInput } from '../logic/firstMonthRentCalculations';
interface Props { result: FirstMonthRentResult; inputs: FirstMonthRentInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const proLabels: Record<string, string> = { full: 'Full Month', partial: 'Partial (Prorated)' };
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
        <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead><tbody>
        <tr><td>Monthly Rent</td><td style={{ textAlign: 'right' }}>{fmt(inputs.monthlyRent)}</td></tr>
        <tr><td>Proration</td><td style={{ textAlign: 'right' }}>{proLabels[inputs.proration]}</td></tr>
        <tr><td>Lease Start Day</td><td style={{ textAlign: 'right' }}>Day {inputs.leaseStartDay}</td></tr>
        <tr><td>Additional Fees</td><td style={{ textAlign: 'right' }}>{fmt(inputs.additionalFees)}</td></tr>
        <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Prorated Rent</td><td style={{ textAlign: 'right' }}>{fmt(result.proratedRentLow)} &ndash; {fmt(result.proratedRentHigh)}</td></tr>
        <tr><td>Fees Due at Signing</td><td style={{ textAlign: 'right' }}>{fmt(result.feesDueAtSigningLow)} &ndash; {fmt(result.feesDueAtSigningHigh)}</td></tr>
        <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Total First Month Cost</td><td style={{ textAlign: 'right' }}>{fmt(result.totalCostLow)} &ndash; {fmt(result.totalCostHigh)}</td></tr>
        </tbody></table></div>);
}
