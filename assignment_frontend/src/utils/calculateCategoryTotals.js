/**
 * Calculate total amount spent per category (sum of negative amounts)
 * @param {Array} transactions - Array of transaction objects
 * @returns {Object} Object with category names as keys and totals as values
 */
export function calculateCategoryTotals(transactions) {
  const totals = {};
  
  // Initialize all categories with 0
  transactions.forEach(transaction => {
    if (!totals[transaction.category]) {
      totals[transaction.category] = 0;
    }
  });

  // Sum negative amounts for each category
  transactions.forEach(transaction => {
    const amount = Number(transaction.amount);
    if (amount < 0) {
      totals[transaction.category] = (totals[transaction.category] || 0) + amount;
    }
  });
  
  return totals;
}
