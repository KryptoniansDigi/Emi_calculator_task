import { useState } from "react";
import { formatCompactINR, formatINR } from "../utils/emi";

export default function BreakdownChart({ schedule }) {
  const [activeIndex, setActiveIndex] = useState(null);

  if (!schedule || schedule.length === 0) return null;

  const maxTotal = Math.max(...schedule.map((row) => row.totalPaid), 1);
  const inspected =
    activeIndex !== null && schedule[activeIndex]
      ? schedule[activeIndex]
      : schedule[0];

  const chartHeight = 190;
  const barGap = schedule.length > 20 ? 3 : schedule.length > 10 ? 5 : 8;
  const barWidth = Math.max(8, Math.floor((560 - barGap * (schedule.length - 1)) / schedule.length));
  const svgWidth = schedule.length * barWidth + (schedule.length - 1) * barGap;

  return (
    <section className="card chart-card" aria-label="Yearly payment breakdown">
      <div className="card-header">
        <div>
          <h2>Yearly breakdown</h2>
          <p className="card-subtitle">Principal vs. interest paid each year</p>
        </div>

        <div className="chart-inspector" aria-live="polite">
          <span className="inspector-year">Year {inspected.year}</span>
          <span className="inspector-item text-blue">
            P: {formatINR(inspected.principalPaid)}
          </span>
          <span className="inspector-item text-red">
            I: {formatINR(inspected.interestPaid)}
          </span>
          <span className="inspector-item text-green">
            {inspected.paidOffPercent.toFixed(0)}% paid
          </span>
        </div>
      </div>

      <div className="chart-wrap">
        <div className="chart-y-axis" aria-hidden="true">
          <span>{formatCompactINR(maxTotal)}</span>
          <span>{formatCompactINR(maxTotal / 2)}</span>
          <span>₹0</span>
        </div>

        <div className="chart-scroll">
          <svg
            viewBox={`0 0 ${svgWidth} ${chartHeight + 24}`}
            className="breakdown-svg"
            role="img"
            aria-label="Stacked bar chart of yearly principal and interest payments"
          >
            <line x1="0" y1="0" x2={svgWidth} y2="0" className="grid-line" />
            <line
              x1="0"
              y1={chartHeight / 2}
              x2={svgWidth}
              y2={chartHeight / 2}
              className="grid-line"
            />
            <line
              x1="0"
              y1={chartHeight}
              x2={svgWidth}
              y2={chartHeight}
              className="grid-line-base"
            />

            {schedule.map((row, idx) => {
              const x = idx * (barWidth + barGap);
              const totalH = (row.totalPaid / maxTotal) * chartHeight;
              const principalH = (row.principalPaid / maxTotal) * chartHeight;
              const interestH = Math.max(0, totalH - principalH);

              const interestY = chartHeight - totalH;
              const principalY = chartHeight - principalH;
              const isSelected = activeIndex === idx;
              const showLabel =
                schedule.length <= 12 ||
                idx === 0 ||
                idx === schedule.length - 1 ||
                (idx + 1) % 5 === 0;

              return (
                <g
                  key={row.year}
                  className={`bar-group${isSelected ? " is-selected" : ""}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  tabIndex={0}
                  role="button"
                  aria-label={`Year ${row.year}: Principal ${formatINR(row.principalPaid)}, Interest ${formatINR(row.interestPaid)}`}
                >
                  <rect
                    x={x}
                    y={0}
                    width={barWidth}
                    height={chartHeight}
                    fill="transparent"
                  />
                  {interestH > 0 && (
                    <rect
                      x={x}
                      y={interestY}
                      width={barWidth}
                      height={interestH}
                      rx={2}
                      className="svg-interest"
                    />
                  )}
                  {principalH > 0 && (
                    <rect
                      x={x}
                      y={principalY}
                      width={barWidth}
                      height={principalH}
                      rx={2}
                      className="svg-principal"
                    />
                  )}
                  {showLabel && (
                    <text
                      x={x + barWidth / 2}
                      y={chartHeight + 16}
                      textAnchor="middle"
                      className="axis-label"
                    >
                      {row.year}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
