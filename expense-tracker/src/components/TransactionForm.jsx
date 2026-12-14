
import { useEffect, useState } from "react";

function TransactionForm({ onAddTransaction, editingTransaction, onUpdateTransaction }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [type, setType] = useState("expense");

  // Load existing transaction details when editing
  useEffect(() => {
    if (editingTransaction) {
      setDescription(editingTransaction.description);
      setAmount(String(editingTransaction.amount));
      setCategory(editingTransaction.category);
      setType(editingTransaction.type);
    }
  }, [editingTransaction]);

  function handleSubmit(event) {
    event.preventDefault();

    const transaction = {
      description: description.trim(),
      amount: Number(amount),
      category,
      type,
    };

    if (!transaction.description || transaction.amount <= 0) {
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

    // Clear form
    setDescription("");
    setAmount("");
    setCategory("Food");
    setType("expense");
  }

  return (
    <div>
      <h2>
        {editingTransaction ? "Edit Transaction" : "Add Transaction"}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount"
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
          <option value="Other">Other</option>
        </select>

        <select
          value={type}
          onChange={(event) => setType(event.target.value)}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <button type="submit">
          {editingTransaction ? "Update Transaction" : "Add Transaction"}
        </button>
      </form>
    </div>
  );
}

export default TransactionForm;
