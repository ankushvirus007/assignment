/**
 * CategorySummary Component
 * Displays total amount spent per category
 * @param {Object} props
 * @param {Object} props.categoryTotals - Object with category totals
 */
export default function CategorySummary({ categoryTotals }) {
  const entries = Object.entries(categoryTotals);
  const hasExpenses = entries.length > 0;

  return (
    <div className="category-summary">
      <h2>Total Spent by Category</h2>
      <div className="summary-list">
        {hasExpenses ? (
          entries.map(([category, total]) => (
            <div key={category} className="summary-item">
              <span className="category-name">{category}:</span>
              <span className="category-total">${Math.abs(total).toFixed(2)}</span>
            </div>
          ))
        ) : (
          <p className="no-expenses">No expenses recorded.</p>
        )}
      </div>
    </div>
  );
}
