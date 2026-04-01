import { useState, useCallback } from 'react';

/**
 * Custom hook for fetching transactions from the API with loading and error states
 * @returns {Object} { transactions, categories, loading, error, fetchTransactions }
 */
export function useFetchTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchTransactions = useCallback(async (category = "ALL") => {
    setLoading(true);
    setError("");

    try {
      const endpoint = category === "ALL"
        ? "/api/v1/transactions"
        : `/api/v1/transactions?category=${category}`;

      const response = await fetch(endpoint);

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      setTransactions(Array.isArray(data) ? data : []);

      // Extract unique categories only when viewing all transactions
      if (Array.isArray(data) && category === "ALL") {
        const uniqueCategories = [...new Set(data.map(t => t.category))];
        setCategories(uniqueCategories);
      }
    } catch (err) {
      setError(err.message || "Failed to fetch transactions. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { transactions, categories, loading, error, fetchTransactions };
}
