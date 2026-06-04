export function formatPrice(
  amount: string | number,
  symbol = "$",
  minorUnit = 2,
): string {
  const num = typeof amount === "string" ? parseInt(amount, 10) : amount;
  const value = num / Math.pow(10, minorUnit);
  return `${symbol}${value.toFixed(minorUnit)}`;
}

export function formatWcPrice(price: string, symbol = "$"): string {
  const num = parseFloat(price);
  if (Number.isNaN(num)) return price;
  return `${symbol}${num.toFixed(2)}`;
}

export function orderStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    pending: "Pending payment",
    processing: "Processing",
    "on-hold": "On hold",
    completed: "Completed",
    cancelled: "Cancelled",
    refunded: "Refunded",
    failed: "Failed",
  };
  return labels[status] ?? status;
}
