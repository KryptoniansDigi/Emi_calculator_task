import { formatINR } from "../utils/emi";

export default function SummaryMetrics({ result, tenureYears }) {
  if (!result) {
    return (
      <section className="card summary-card" aria-live="polite" aria-label="EMI summary">
        <div className="invalid-state">
          <h2>Check your inputs</h2>
          <p>Enter valid loan amount, interest rate, and tenure to calculate your monthly EMI.</p>
        </div>
      </section>
    );
  }

  const principalRatio = (result.principal / result.totalPayment) * 100;
  const interestRatio = 100 - principalRatio;

  return (
    <section className="card summary-card" aria-live="polite" aria-label="EMI summary">
      <div className="summary-hero">
        <div>
          <p className="metric-label">Monthly EMI</p>
          <p className="emi-value">{formatINR(result.emi)}</p>
        </div>
        <span className="tenure-pill">
          {tenureYears * 12} monthly installments
        </span>
      </div>

      <div className="kpi-grid">
        <div className="kpi-item kpi-blue">
          <div className="kpi-label-row">
            <span className="dot dot-blue" aria-hidden="true" />
            <span>Principal</span>
          </div>
          <strong className="kpi-value">{formatINR(result.principal)}</strong>
          <span className="kpi-sub">{principalRatio.toFixed(1)}% of total</span>
        </div>

        <div className="kpi-item kpi-red">
          <div className="kpi-label-row">
            <span className="dot dot-red" aria-hidden="true" />
            <span>Total interest</span>
          </div>
          <strong className="kpi-value">{formatINR(result.totalInterest)}</strong>
          <span className="kpi-sub">{interestRatio.toFixed(1)}% of total</span>
        </div>

        <div className="kpi-item kpi-green">
          <div className="kpi-label-row">
            <span className="dot dot-green" aria-hidden="true" />
            <span>Total payable</span>
          </div>
          <strong className="kpi-value">{formatINR(result.totalPayment)}</strong>
          <span className="kpi-sub">
            {interestRatio <= 35 ? "Low interest load" : "High interest load"}
          </span>
        </div>
      </div>

      <div className="breakdown-block">
        <div className="breakdown-header">
          <span>Payment composition</span>
          <span className="breakdown-legend">
            <span><i className="dot dot-blue" /> Principal {principalRatio.toFixed(0)}%</span>
            <span><i className="dot dot-red" /> Interest {interestRatio.toFixed(0)}%</span>
          </span>
        </div>
        <div className="payment-bar" role="img" aria-label={`Principal ${principalRatio.toFixed(1)}%, Interest ${interestRatio.toFixed(1)}%`}>
          <div className="bar-principal" style={{ width: `${principalRatio}%` }} />
          <div className="bar-interest" style={{ width: `${interestRatio}%` }} />
        </div>
      </div>
    </section>
  );
}
