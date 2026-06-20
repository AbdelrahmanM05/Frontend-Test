export function formatMoney(value, suffix = "") {
  if (typeof value !== "number") return value ?? "";
  return `$${value.toFixed(2)}${suffix}`;
}

export function lineTotal(unitPrice, quantity) {
  return Number((unitPrice * quantity).toFixed(2));
}

export function sumLines(lines) {
  return Number(
    lines.reduce((total, line) => total + lineTotal(line.unitPrice, line.quantity), 0).toFixed(2),
  );
}
