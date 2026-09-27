// Reusable PKR currency formatter used everywhere an amount is displayed,
// so the "Rs. 1,250,000" style stays consistent across the app.
export function formatCurrency(amount) {
  const value = Number(amount) || 0;
  const formatted = new Intl.NumberFormat('en-PK', {
    maximumFractionDigits: 0,
  }).format(value);
  return `Rs. ${formatted}`;
}
