function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function TransactionList({ transactions, onDelete, onEdit }) {
  return (
    <div className="transaction-list">
      {transactions.map((transaction) => (
        <div className="transaction-row" key={transaction.id}>
          <div className="transaction-info">
            <div className="transaction-icon">
              {transaction.type === "income" ? "↙" : "↗"}
            </div>

            <div>
              <strong>{transaction.description}</strong>
              <p>
                {transaction.category} · {transaction.date}
                {transaction.isRecurringSalary && " · Automatic salary"}
              </p>
            </div>
          </div>

          <div className="transaction-actions">
            <strong
              className={
                transaction.type === "income" ? "positive" : "negative"
              }
            >
              {transaction.type === "income" ? "+" : "-"}
              {formatCurrency(transaction.amount)}
            </strong>

            <button
              className="text-button"
              type="button"
              onClick={() => onEdit(transaction)}
            >
              Edit
            </button>

            {!transaction.isRecurringSalary && (
              <button
                className="text-button delete-button"
                type="button"
                onClick={() => onDelete(transaction.id)}
              >
                Delete
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;