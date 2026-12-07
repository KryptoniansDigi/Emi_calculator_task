import { useState } from "react";
import { LOAN_PRESETS } from "../utils/emi";

export default function Header({ currentValues, onSelectPreset, onCopyShareLink }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const ok = await onCopyShareLink();
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <header className="topbar">
      <div className="topbar-title-group">
        <div className="brand-badge" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect x="2" y="10" width="3.5" height="6" rx="1" fill="#2563EB" />
            <rect x="7.25" y="6" width="3.5" height="10" rx="1" fill="#059669" />
            <rect x="12.5" y="2.5" width="3.5" height="13.5" rx="1" fill="#DC2626" />
          </svg>
        </div>
        <div>
          <h1 id="page-title">Loan EMI calculator</h1>
          <p className="subtitle">
            Monthly repayment, interest cost, and yearly schedule
          </p>
        </div>
      </div>

      <div className="topbar-actions">
        <div className="preset-group" role="group" aria-label="Loan presets">
          {LOAN_PRESETS.map((preset) => {
            const isActive =
              currentValues.amount === preset.amount &&
              currentValues.rate === preset.rate &&
              currentValues.tenure === preset.tenure;

            return (
              <button
                key={preset.id}
                type="button"
                className={`preset-btn${isActive ? " is-active" : ""}`}
                onClick={() => onSelectPreset(preset)}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className={`share-btn${copied ? " is-copied" : ""}`}
          onClick={handleShare}
          title="Copy shareable link with current loan values"
        >
          {copied ? "Link copied" : "Share"}
        </button>
      </div>
    </header>
  );
}
