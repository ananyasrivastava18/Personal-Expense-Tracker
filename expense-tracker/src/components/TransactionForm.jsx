import { useEffect, useState } from "react";

function getToday() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function TransactionForm({
  onAddTransaction,
  editingTransaction,
  onUpdateTransaction,
}) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [type, setType] = useState("expense");
  const [date, setDate] = useState(getToday());

  useEffect(() => {
    if (editingTransaction) {
      setDescription(editingTransaction.description);
      setAmount(String(editingTransaction.amount));
      setCategory(editingTransaction.category);
      setType(editingTransaction.type);
      setDate(editingTransaction.date || getToday());
    } else {
      resetForm();
    }
  }, [editingTransaction]);

  function resetForm() {
    setDescription("");
    setAmount("");
    setCategory("Food");
    setType("expense");
    setDate(getToday());
  }

  function handleSubmit(event) {
    event.preventDefault();

    const transaction = {
      description: description.trim(),
      amount: Number(amount),
      category,
      type,
      date,
    };

    if (
      !transaction.description ||
      !Number.isFinite(transaction.amount) ||
      transaction.amount <= 0 ||
      !transaction.date
    ) {
      alert("Please enter valid transaction details.");
      return;
    }

    if (editingTransaction) {
      onUpdateTransaction({
        ...transaction,
        id: editingTransaction.id,
      });
    } else {
      onAddTransaction({
        ...transaction,
        id: Date.now(),
      });
    }

    resetForm();
  }

  return (
    <div className="form-panel">
      <h3>{editingTransaction ? "Edit transaction" : "Add a transaction"}</h3>

      <form className="transaction-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount (₹)"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          required
        />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Salary">Salary</option>
          <option value="Rent">Rent</option>
          <option value="Bills">Bills</option>
          <option value="Health">Health</option>
          <option value="Other">Other</option>
        </select>

        <select
          value={type}
          onChange={(event) => setType(event.target.value)}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          required
        />

        <button className="primary-button" type="submit">
          {editingTransaction ? "Update transaction" : "Add transaction"}
        </button>

        {editingTransaction && (
          <button
            className="secondary-button"
            type="button"
            onClick={resetForm}
          >
            Clear form
          </button>
        )}
      </form>
    </div>
  );
}

export default TransactionForm;