import { LIMITS, formatCompactINR } from "../utils/emi";

function sliderPercent(value, min, max) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return 0;
  const clamped = Math.min(max, Math.max(min, numeric));
  return ((clamped - min) / (max - min)) * 100;
}

export default function LoanInputs({
  amount,
  rate,
  tenure,
  errors,
  onAmountChange,
  onRateChange,
  onTenureChange,
}) {
  const amountPct = sliderPercent(amount, LIMITS.amount.min, LIMITS.amount.max);
  const ratePct = sliderPercent(rate, LIMITS.rate.min, LIMITS.rate.max);
  const tenurePct = sliderPercent(tenure, LIMITS.tenure.min, LIMITS.tenure.max);

  return (
    <section className="card input-card" aria-label="Loan parameters">
      <div className="card-header">
        <h2>Loan parameters</h2>
        <span className="card-meta">Reducing balance</span>
      </div>

      <form className="input-stack" onSubmit={(e) => e.preventDefault()} noValidate>
        <div className="field">
          <div className="field-top">
            <label htmlFor="loan-amount">Loan amount</label>
            <span className="field-badge">
              {errors.amount ? "Invalid" : formatCompactINR(Number(amount))}
            </span>
          </div>

          <div className={`input-wrap${errors.amount ? " has-error" : ""}`}>
            <span className="input-affix" aria-hidden="true">₹</span>
            <input
              id="loan-amount"
              type="number"
              min={LIMITS.amount.min}
              max={LIMITS.amount.max}
              step={LIMITS.amount.step}
              inputMode="numeric"
              value={amount}
              onChange={(e) => onAmountChange(e.target.value)}
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={errors.amount ? "amount-error" : "amount-hint"}
            />
          </div>

          <input
            type="range"
            className="range-slider"
            aria-label="Loan amount slider"
            min={LIMITS.amount.min}
            max={LIMITS.amount.max}
            step={10000}
            value={Number.isFinite(Number(amount)) ? Math.min(LIMITS.amount.max, Math.max(LIMITS.amount.min, Number(amount))) : LIMITS.amount.min}
            onChange={(e) => onAmountChange(e.target.value)}
            style={{ "--fill": `${amountPct}%` }}
          />

          <div className="field-foot">
            {errors.amount ? (
              <small className="error" id="amount-error">{errors.amount}</small>
            ) : (
              <>
                <small className="hint" id="amount-hint">₹1,000</small>
                <small className="hint">₹10 Cr</small>
              </>
            )}
          </div>
        </div>

        <div className="field">
          <div className="field-top">
            <label htmlFor="interest-rate">Annual interest rate</label>
            <span className="field-badge">
              {errors.rate ? "Invalid" : `${Number(rate || 0).toFixed(1)}% p.a.`}
            </span>
          </div>

          <div className={`input-wrap${errors.rate ? " has-error" : ""}`}>
            <input
              id="interest-rate"
              type="number"
              min={LIMITS.rate.min}
              max={LIMITS.rate.max}
              step={LIMITS.rate.step}
              inputMode="decimal"
              value={rate}
              onChange={(e) => onRateChange(e.target.value)}
              aria-invalid={Boolean(errors.rate)}
              aria-describedby={errors.rate ? "rate-error" : "rate-hint"}
            />
            <span className="input-affix" aria-hidden="true">%</span>
          </div>

          <input
            type="range"
            className="range-slider"
            aria-label="Annual interest rate slider"
            min={LIMITS.rate.min}
            max={LIMITS.rate.max}
            step={0.1}
            value={Number.isFinite(Number(rate)) ? Math.min(LIMITS.rate.max, Math.max(LIMITS.rate.min, Number(rate))) : LIMITS.rate.min}
            onChange={(e) => onRateChange(e.target.value)}
            style={{ "--fill": `${ratePct}%` }}
          />

          <div className="field-foot">
            {errors.rate ? (
              <small className="error" id="rate-error">{errors.rate}</small>
            ) : (
              <>
                <small className="hint" id="rate-hint">0%</small>
                <small className="hint">40%</small>
              </>
            )}
          </div>
        </div>

        <div className="field">
          <div className="field-top">
            <label htmlFor="tenure">Loan tenure</label>
            <span className="field-badge">
              {errors.tenure ? "Invalid" : `${Number(tenure || 0) * 12} months`}
            </span>
          </div>

          <div className={`input-wrap${errors.tenure ? " has-error" : ""}`}>
            <input
              id="tenure"
              type="number"
              min={LIMITS.tenure.min}
              max={LIMITS.tenure.max}
              step={LIMITS.tenure.step}
              inputMode="numeric"
              value={tenure}
              onChange={(e) => onTenureChange(e.target.value)}
              aria-invalid={Boolean(errors.tenure)}
              aria-describedby={errors.tenure ? "tenure-error" : "tenure-hint"}
            />
            <span className="input-affix">years</span>
          </div>

          <input
            type="range"
            className="range-slider"
            aria-label="Loan tenure slider"
            min={LIMITS.tenure.min}
            max={LIMITS.tenure.max}
            step={1}
            value={Number.isFinite(Number(tenure)) ? Math.min(LIMITS.tenure.max, Math.max(LIMITS.tenure.min, Number(tenure))) : LIMITS.tenure.min}
            onChange={(e) => onTenureChange(e.target.value)}
            style={{ "--fill": `${tenurePct}%` }}
          />

          <div className="field-foot">
            {errors.tenure ? (
              <small className="error" id="tenure-error">{errors.tenure}</small>
            ) : (
              <>
                <small className="hint" id="tenure-hint">1 year</small>
                <small className="hint">30 years</small>
              </>
            )}
          </div>
        </div>
      </form>
    </section>
  );
}
