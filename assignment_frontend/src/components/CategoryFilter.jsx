/**
 * CategoryFilter Component
 * Dropdown to filter transactions by category
 * @param {Object} props
 * @param {string} props.selectedCategory - Currently selected category
 * @param {Array} props.categories - Available categories to choose from
 * @param {Function} props.onCategoryChange - Callback when category is changed
 */
export default function CategoryFilter({ selectedCategory, categories, onCategoryChange }) {
  return (
    <div className="filter-section">
      <label htmlFor="category-select">Filter by Category:</label>
      <select
        id="category-select"
        value={selectedCategory}
        onChange={onCategoryChange}
        className="category-select"
      >
        <option value="ALL">All Categories</option>
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
    </div>
  );
}
