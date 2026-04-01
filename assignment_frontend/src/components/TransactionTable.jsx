/**
 * TransactionTable Component
 * Displays transactions in a table format
 * @param {Object} props
 * @param {Array} props.transactions - Array of transaction objects to display
 */
export default function TransactionTable({ transactions }) {
  if (transactions.length === 0) {
    return <p className="no-transactions">No transactions found.</p>;
  }

  return (
    <div className="transactions-container">
      <table className="transactions-table">
        <thead>
          <tr>
            <th>Description</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction, index) => {
            const amount = Number(transaction.amount);
            return (
              <tr key={index} className={amount < 0 ? 'expense' : 'income'}>
                <td>{transaction.description}</td>
                <td className="amount">${Math.abs(amount).toFixed(2)}</td>
                <td>{transaction.category}</td>
                <td>
                  <span className={`status ${transaction.status.toLowerCase()}`}>
                    {transaction.status}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
