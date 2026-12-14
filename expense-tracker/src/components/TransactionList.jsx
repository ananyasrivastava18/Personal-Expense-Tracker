
function TransactionList({ transactions, onDelete, onEdit }) {
  return (
    <div>
      <h2>Recent Transactions</h2>

      {transactions.length === 0 && <p>No transactions found.</p>}

      {transactions.map((transaction) => (
        <div key={transaction.id}>
          <span>
            {transaction.description} - ₹{transaction.amount}
            {" "}({transaction.category} - {transaction.type})
          </span>

          <button onClick={() => onEdit(transaction)}>
            Edit
          </button>

          <button onClick={() => onDelete(transaction.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;
