/**
 * Parses a currency string (e.g., "$29.99" or "Item total: $29.99") into a number.
 */
export function parsePrice(priceText: string): number {
  const match = priceText.match(/\$?\s*(\d+(?:\.\d{1,2})?)/);
  if (!match) {
    throw new Error(`Unable to parse price from text: "${priceText}"`);
  }
  return Number.parseFloat(match[1]);
}

/**
 * Rounds a floating-point monetary value to two decimal places.
 */
export function roundCurrency(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 100) / 100;
}

/**
 * Formats a numeric price as a USD string (e.g., 29.9 -> "$29.90").
 */
export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
