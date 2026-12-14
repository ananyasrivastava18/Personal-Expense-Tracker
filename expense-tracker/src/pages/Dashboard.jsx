
import { useState } from "react";
import SummaryCard from "../components/SummaryCard";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

function Dashboard() {
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      description: "Monthly Salary",
      amount: 50000,
      category: "Salary",
      type: "income",
    },
    {
      id: 2,
      description: "Grocery Shopping",
      amount: 2000,
      category: "Food",
      type: "expense",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [transactionType, setTransactionType] = useState("all");

  // Store the transaction currently being edited
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Add transaction
  function addTransaction(newTransaction) {
    setTransactions((previousTransactions) => [
      ...previousTransactions,
      newTransaction,
    ]);
  }

  // Delete transaction
  function deleteTransaction(id) {
    setTransactions((previousTransactions) =>
      previousTransactions.filter(
        (transaction) => transaction.id !== id
      )
    );

    // Exit edit mode if the edited transaction is deleted
    if (editingTransaction?.id === id) {
      setEditingTransaction(null);
    }
  }

  // Select a transaction for editing
  function editTransaction(transaction) {
    setEditingTransaction(transaction);
  }

  // Update existing transaction
  function updateTransaction(updatedTransaction) {
    setTransactions((previousTransactions) =>
      previousTransactions.map((transaction) =>
        transaction.id === updatedTransaction.id
          ? updatedTransaction
          : transaction
      )
    );

    setEditingTransaction(null);
  }

  // Calculate income
  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  // Calculate expenses
  const totalExpenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const balance = totalIncome - totalExpenses;

  // Search and filter
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = transaction.description
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesType =
      transactionType === "all" ||
      transaction.type === transactionType;

    return matchesSearch && matchesType;
  });

  return (
    <div>
      <h1>Dashboard</h1>

      <SummaryCard title="Total Income" amount={`₹${totalIncome}`} />
      <SummaryCard title="Total Expenses" amount={`₹${totalExpenses}`} />
      <SummaryCard title="Remaining Balance" amount={`₹${balance}`} />

      <TransactionForm
        onAddTransaction={addTransaction}
        editingTransaction={editingTransaction}
        onUpdateTransaction={updateTransaction}
      />

      <div>
        <h3>Search Transactions</h3>

        <input
          type="text"
          placeholder="Search by description..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <div>
        <h3>Filter by Type</h3>

        <select
          value={transactionType}
          onChange={(event) => setTransactionType(event.target.value)}
        >
          <option value="all">All Transactions</option>
          <option value="income">Income Only</option>
          <option value="expense">Expenses Only</option>
        </select>
      </div>

      <TransactionList
        transactions={filteredTransactions}
        onDelete={deleteTransaction}
        onEdit={editTransaction}
      />
    </div>
  );
}

export default Dashboard;
