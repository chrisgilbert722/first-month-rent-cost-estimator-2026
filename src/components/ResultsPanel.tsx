import { FirstMonthRentResult } from '../logic/firstMonthRentCalculations';
interface Props { result: FirstMonthRentResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (<div className="results-panel"><h2>Estimated First Month Cost</h2>
        <div className="hero-number">{fmt(result.totalCostLow)} &ndash; {fmt(result.totalCostHigh)}</div>
        <div className="hero-label">Estimated total due at move-in</div>
        <div className="secondary-results">
            <div className="secondary-stat"><div className="stat-value">{fmt(result.proratedRentLow)}</div><div className="stat-label">Prorated Low</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.avgTotalCost)}</div><div className="stat-label">Midpoint Estimate</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.proratedRentHigh)}</div><div className="stat-label">Prorated High</div></div>
        </div>
        <p style={{ fontSize: '0.7rem', opacity: 0.75, marginTop: 'var(--space-4)' }}>Informational estimate only &mdash; not legal or financial advice.</p>
    </div>);
}
