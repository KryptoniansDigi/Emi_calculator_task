import { useMemo, useState } from "react";
import React from "react";
import Header from "./components/Header";
import LoanInputs from "./components/LoanInputs";
import SummaryMetrics from "./components/SummaryMetrics";
import BreakdownChart from "./components/BreakdownChart";
import AmortizationTable from "./components/AmortizationTable";
import {
  buildYearlySchedule,
  calculateEMI,
  validateLoanInputs,
} from "./utils/emi";

function getInitialValues() {
  if (typeof window === "undefined") {
    return { amount: "1000000", rate: "8.5", tenure: "5" };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    amount: params.get("amount") || "1000000",
    rate: params.get("rate") || "8.5",
    tenure: params.get("tenure") || "5",
  };
}

export default function App() {
  const initial = useMemo(() => getInitialValues(), []);
  const [amount, setAmount] = useState(initial.amount);
  const [rate, setRate] = useState(initial.rate);
  const [tenure, setTenure] = useState(initial.tenure);

  const errors = useMemo(
    () => validateLoanInputs({ amount, rate, tenure }),
    [amount, rate, tenure]
  );

  const isValid = !errors.amount && !errors.rate && !errors.tenure;
  const amountNum = Number(amount);
  const rateNum = Number(rate);
  const tenureNum = Number(tenure);

  const result = useMemo(() => {
    if (!isValid) return null;

    const months = tenureNum * 12;
    const emi = calculateEMI(amountNum, rateNum, months);
    const totalPayment = emi * months;

    return {
      emi,
      totalPayment,
      totalInterest: totalPayment - amountNum,
      principal: amountNum,
    };
  }, [amountNum, rateNum, tenureNum, isValid]);

  const schedule = useMemo(() => {
    if (!isValid) return [];
    return buildYearlySchedule(amountNum, rateNum, tenureNum);
  }, [amountNum, rateNum, tenureNum, isValid]);

  const handleSelectPreset = (preset) => {
    setAmount(preset.amount);
    setRate(preset.rate);
    setTenure(preset.tenure);
  };

  const handleCopyShareLink = async () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("amount", amount);
      url.searchParams.set("rate", rate);
      url.searchParams.set("tenure", tenure);
      window.history.replaceState({}, "", url.toString());

      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url.toString());
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  return (
    <div className="app-shell">
      <main className="dashboard" aria-labelledby="page-title">
        <Header
          currentValues={{ amount, rate, tenure }}
          onSelectPreset={handleSelectPreset}
          onCopyShareLink={handleCopyShareLink}
        />

        <div className="dashboard-grid">
          <div className="left-column">
            <LoanInputs
              amount={amount}
              rate={rate}
              tenure={tenure}
              errors={errors}
              onAmountChange={setAmount}
              onRateChange={setRate}
              onTenureChange={setTenure}
            />
          </div>

          <div className="right-column">
            <SummaryMetrics result={result} tenureYears={tenureNum} />
            <BreakdownChart schedule={schedule} />
          </div>
        </div>

        <AmortizationTable schedule={schedule} />

        <footer className="disclaimer">
          Calculations use a fixed annual rate and monthly reducing balance. Actual lender terms and fees may vary.
        </footer>
      </main>
    </div>
  );
}
