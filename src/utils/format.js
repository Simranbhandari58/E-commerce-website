/**
 * Format a numeric GBP price for storefront display.
 * @param {number} amount
 * @returns {string}
 */
export function formatGBP(amount) {
  return `£${Number(amount).toFixed(2)}`;
}
