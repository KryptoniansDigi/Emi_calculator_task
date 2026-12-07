import { useState } from "react";
import { formatINR } from "../utils/emi";

export default function AmortizationTable({ schedule }) {
  const [expanded, setExpanded] = useState(false);

  if (!schedule || schedule.length === 0) return null;

  const visibleRows = expanded ? schedule : schedule.slice(0, 6);
  const canToggle = schedule.length > 6;

  return (
    <section className="card table-card" aria-label="Amortization schedule">
      <div className="card-header">
        <div>
          <h2>Amortization schedule</h2>
          <p className="card-subtitle">Year-by-year repayment and remaining balance</p>
        </div>

        {canToggle && (
          <button
            type="button"
            className="toggle-btn"
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? "Show fewer years" : `Show all ${schedule.length} years`}
          </button>
        )}
      </div>

      <div className="table-scroll">
        <table className="schedule-table">
          <thead>
            <tr>
              <th>Year</th>
              <th className="num">Principal</th>
              <th className="num">Interest</th>
              <th className="num">Total paid</th>
              <th className="num">Ending balance</th>
              <th className="num">Paid off</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr key={row.year}>
                <td className="year-cell">Year {row.year}</td>
                <td className="num text-blue">{formatINR(row.principalPaid)}</td>
                <td className="num text-red">{formatINR(row.interestPaid)}</td>
                <td className="num">{formatINR(row.totalPaid)}</td>
                <td className="num">{formatINR(row.endingBalance)}</td>
                <td className="num">
                  <span className="progress-cell">
                    <span className="mini-track" aria-hidden="true">
                      <span
                        className="mini-fill"
                        style={{ width: `${row.paidOffPercent}%` }}
                      />
                    </span>
                    <span className="text-green">{row.paidOffPercent.toFixed(0)}%</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
