import { useState, useEffect } from 'react'
import './App.css'
import { useFetchTransactions } from './hooks/useFetchTransactions'
import { calculateCategoryTotals } from './utils/calculateCategoryTotals'
import {
  CategoryFilter,
  LoadingIndicator,
  ErrorMessage,
  TransactionTable,
  CategorySummary,
} from './components'

export default function App() {
  const { transactions, categories, loading, error, fetchTransactions } = useFetchTransactions();
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  // Fetch initial transactions on component mount
  useEffect(() => {
    fetchTransactions("ALL");
  }, [fetchTransactions]);

  // Handle category filter change
  const handleCategoryChange = (e) => {
    const category = e.target.value;
    setSelectedCategory(category);
    fetchTransactions(category);
  };

  // Calculate category totals
  const categoryTotals = calculateCategoryTotals(transactions);

  return (
    <div className="app-container">
      <h1>Transaction Manager</h1>

      <CategoryFilter
        selectedCategory={selectedCategory}
        categories={categories}
        onCategoryChange={handleCategoryChange}
      />

      {loading && <LoadingIndicator />}

      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <>
          <TransactionTable transactions={transactions} />

          {transactions.length > 0 && (
            <CategorySummary categoryTotals={categoryTotals} />
          )}
        </>
      )}
    </div>
  );
}

