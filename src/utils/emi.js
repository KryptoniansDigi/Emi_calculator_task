export const LIMITS = {
  amount: { min: 1000, max: 100000000, step: 5000 },
  rate: { min: 0, max: 40, step: 0.1 },
  tenure: { min: 1, max: 30, step: 1 },
};

export const LOAN_PRESETS = [
  { id: "home", label: "Home loan", amount: "3500000", rate: "8.5", tenure: "20" },
  { id: "car", label: "Car loan", amount: "1000000", rate: "9.2", tenure: "5" },
  { id: "personal", label: "Personal loan", amount: "300000", rate: "12.5", tenure: "3" },
];

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatINR(value) {
  if (!Number.isFinite(value)) return "₹0";
  return inrFormatter.format(Math.round(value));
}

export function formatCompactINR(value) {
  if (!Number.isFinite(value)) return "₹0";
  const abs = Math.abs(value);
  if (abs >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
  if (abs >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
  if (abs >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
  return formatINR(value);
}

export function validateLoanInputs({ amount, rate, tenure }) {
  const amountNum = Number(amount);
  const rateNum = Number(rate);
  const tenureNum = Number(tenure);

  return {
    amount:
      amount.trim() === "" ||
      !Number.isFinite(amountNum) ||
      amountNum < LIMITS.amount.min ||
      amountNum > LIMITS.amount.max
        ? "Enter an amount between ₹1,000 and ₹10 crore."
        : "",
    rate:
      rate.trim() === "" ||
      !Number.isFinite(rateNum) ||
      rateNum < LIMITS.rate.min ||
      rateNum > LIMITS.rate.max
        ? "Enter a rate between 0% and 40%."
        : "",
    tenure:
      tenure.trim() === "" ||
      !Number.isInteger(tenureNum) ||
      tenureNum < LIMITS.tenure.min ||
      tenureNum > LIMITS.tenure.max
        ? "Enter a whole number of years between 1 and 30."
        : "",
  };
}

export function calculateEMI(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) return principal / months;

  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * factor) / (factor - 1);
}

export function buildYearlySchedule(principal, annualRate, years) {
  const months = years * 12;
  const emi = calculateEMI(principal, annualRate, months);
  const monthlyRate = annualRate / 12 / 100;

  let balance = principal;
  const schedule = [];

  for (let year = 1; year <= years; year += 1) {
    let yearPrincipal = 0;
    let yearInterest = 0;

    for (let m = 0; m < 12; m += 1) {
      const interest = balance * monthlyRate;
      const principalPaid = Math.min(balance, emi - interest);
      balance = Math.max(0, balance - principalPaid);
      yearInterest += interest;
      yearPrincipal += principalPaid;
    }

    schedule.push({
      year,
      principalPaid: yearPrincipal,
      interestPaid: yearInterest,
      totalPaid: yearPrincipal + yearInterest,
      endingBalance: balance,
      paidOffPercent: ((principal - balance) / principal) * 100,
    });
  }

  return schedule;
}
