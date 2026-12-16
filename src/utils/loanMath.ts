export function monthlyPayment(principal: number, aprPercent: number, months: number): number {
  const rate = aprPercent / 100 / 12;
  if (rate === 0) return principal / months;
  return principal * rate / (1 - Math.pow(1 + rate, -months));
}

export function formatCurrency(value: number, digits = 0): string {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export const representativeExample = (() => {
  const amount = 5000;
  const apr = 15.99;
  const months = 36;
  const payment = monthlyPayment(amount, apr, months);
  return { amount, apr, months, payment, total: payment * months };
})();