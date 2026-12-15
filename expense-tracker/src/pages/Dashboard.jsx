
import { useEffect, useMemo, useState } from "react";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import InvestmentTracker from "../components/InvestmentTracker";

const SAVINGS_GOAL = 1200000;
const YEAR = 2027;

const salarySchedule = Array.from({ length: 12 }, (_, index) => {
  const month = index + 1;
  const monthString = String(month).padStart(2, "0");

  return {
    id: `salary-${YEAR}-${monthString}`,
    description: "Monthly Salary",
    amount: month === 1 ? 88000 : 150000,
    category: "Salary",
    type: "income",
    date: `${YEAR}-${monthString}-01`,
    isRecurringSalary: true,
  };
});

function loadTransactions() {
  let savedTransactions = [];

  try {
    const saved = localStorage.getItem("transactions");
    savedTransactions = saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Could not load transactions:", error);
  }

  if (!Array.isArray(savedTransactions)) {
    savedTransactions = [];
  }

  // Add missing automatic salary entries without duplicates.
  const existingIds = new Set(
    savedTransactions.map((transaction) => transaction.id)
  );

  return [
    ...savedTransactions,
    ...salarySchedule.filter((salary) => !existingIds.has(salary.id)),
  ];
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function Dashboard() {
  const [transactions, setTransactions] = useState(loadTransactions);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [transactionType, setTransactionType] = useState("all");
  const [selectedMonth, setSelectedMonth] = useState("2027-01");

  // Save transactions whenever they change.
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Only include transactions belonging to 2027.
  const yearTransactions = useMemo(
    () =>
      transactions.filter((transaction) =>
        transaction.date?.startsWith(String(YEAR))
      ),
    [transactions]
  );

  // Filter transactions for the selected month.
  const monthlyTransactions = useMemo(
    () =>
      yearTransactions.filter((transaction) =>
        transaction.date?.startsWith(selectedMonth)
      ),
    [yearTransactions, selectedMonth]
  );

  // Annual income.
  const yearIncome = yearTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + Number(transaction.amount), 0);

  // Annual expenses.
  const yearExpenses = yearTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + Number(transaction.amount), 0);

  // Annual savings.
  const yearSavings = yearIncome - yearExpenses;

  const remainingSavings = SAVINGS_GOAL - yearSavings;

  // Maximum expenses allowed to achieve the annual savings goal.
  const expenseLimit = yearIncome - SAVINGS_GOAL;

  const savingsProgress = Math.max(
    0,
    Math.min((yearSavings / SAVINGS_GOAL) * 100, 100)
  );

  // Monthly income.
  const monthlyIncome = monthlyTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + Number(transaction.amount), 0);

  // Monthly expenses.
  const monthlyExpenses = monthlyTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + Number(transaction.amount), 0);

  const monthlySavings = monthlyIncome - monthlyExpenses;

  // Monthly savings target:
  // January: ₹88,000
  // February–December: remaining target divided across 11 months.
  const monthlySavingsTarget =
    selectedMonth === "2027-01"
      ? 88000
      : (SAVINGS_GOAL - 88000) / 11;

  const monthlyExpenseBudget = Math.max(
    0,
    monthlyIncome - monthlySavingsTarget
  );

  // Search and filter transactions.
  const filteredTransactions = monthlyTransactions.filter((transaction) => {
    const matchesSearch = transaction.description
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesType =
      transactionType === "all" ||
      transaction.type === transactionType;

    return matchesSearch && matchesType;
  });

  // Add transaction.
  function addTransaction(newTransaction) {
    setTransactions((previous) => [...previous, newTransaction]);
  }

  // Update transaction.
  function updateTransaction(updatedTransaction) {
    setTransactions((previous) =>
      previous.map((transaction) =>
        transaction.id === updatedTransaction.id
          ? { ...transaction, ...updatedTransaction }
          : transaction
      )
    );

    setEditingTransaction(null);
  }

  // Delete transaction.
  function deleteTransaction(id) {
    setTransactions((previous) =>
      previous.filter((transaction) => transaction.id !== id)
    );

    if (editingTransaction?.id === id) {
      setEditingTransaction(null);
    }
  }

  return (
    <main className="dashboard">

      {/* Dashboard heading */}
      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">YOUR FINANCIAL OVERVIEW</p>
          <h1>Personal Finance Dashboard</h1>
          <p className="subheading">
            Make every rupee count. Stay on track with your 2027 savings goal.
          </p>
        </div>

        <div className="year-badge">
          Financial year {YEAR}
        </div>
      </div>

      {/* Annual financial summary */}
      <section className="summary-grid">

        <article className="summary-card income-card">
          <span className="card-label">Total income · 2027</span>
          <h2>{formatCurrency(yearIncome)}</h2>
          <p>Including automatic monthly salary</p>
        </article>

        <article className="summary-card expense-card">
          <span className="card-label">Total expenses · 2027</span>
          <h2>{formatCurrency(yearExpenses)}</h2>
          <p>Keep expenses within your annual budget</p>
        </article>

        <article className="summary-card savings-card">
          <span className="card-label">Net savings · 2027</span>
          <h2>{formatCurrency(yearSavings)}</h2>
          <p>Income minus recorded expenses</p>
        </article>

        <article className="summary-card goal-card">
          <span className="card-label">Savings target</span>
          <h2>{formatCurrency(SAVINGS_GOAL)}</h2>
          <p>
            {formatCurrency(Math.max(0, remainingSavings))} left to save
          </p>
        </article>

      </section>

      {/* Annual savings goal */}
      <section className="goal-panel">

        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR BIG GOAL</p>
            <h2>Save ₹12 lakh in 2027</h2>
          </div>

          <span className="progress-percentage">
            {savingsProgress.toFixed(1)}%
          </span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${savingsProgress}%` }}
          />
        </div>

        <div className="goal-details">
          <span>Saved: {formatCurrency(yearSavings)}</span>
          <span>Target: {formatCurrency(SAVINGS_GOAL)}</span>
        </div>

        <div className="budget-insight">

          <div>
            <span className="insight-label">
              Maximum annual expenses
            </span>
            <strong>{formatCurrency(Math.max(0, expenseLimit))}</strong>
          </div>

          <div>
            <span className="insight-label">
              Expenses recorded
            </span>
            <strong>{formatCurrency(yearExpenses)}</strong>
          </div>

          <div>
            <span className="insight-label">
              Expense budget remaining
            </span>
            <strong
              className={
                yearExpenses > expenseLimit ? "negative" : "positive"
              }
            >
              {formatCurrency(expenseLimit - yearExpenses)}
            </strong>
          </div>

        </div>
      </section>

      {/* Investment portfolio */}
      <InvestmentTracker />

      {/* Monthly breakdown */}
      <section className="monthly-panel">

        <div className="section-heading">
          <div>
            <p className="eyebrow">MONTHLY BREAKDOWN</p>
            <h2>How is your month going?</h2>
          </div>

          <input
            className="month-picker"
            type="month"
            min="2027-01"
            max="2027-12"
            value={selectedMonth}
            onChange={(event) => setSelectedMonth(event.target.value)}
          />
        </div>

        <div className="monthly-grid">

          <div className="monthly-stat">
            <span>Income</span>
            <strong className="positive">
              {formatCurrency(monthlyIncome)}
            </strong>
          </div>

          <div className="monthly-stat">
            <span>Expenses</span>
            <strong className="negative">
              {formatCurrency(monthlyExpenses)}
            </strong>
          </div>

          <div className="monthly-stat">
            <span>Net savings</span>
            <strong>{formatCurrency(monthlySavings)}</strong>
          </div>

          <div className="monthly-stat">
            <span>Expense allowance</span>
            <strong>{formatCurrency(monthlyExpenseBudget)}</strong>
          </div>

        </div>

        <p className="budget-message">
          {monthlyExpenses > monthlyExpenseBudget
            ? `You are ${formatCurrency(monthlyExpenses - monthlyExpenseBudget)} over this month's expense allowance.`
            : `You have ${formatCurrency(monthlyExpenseBudget - monthlyExpenses)} of this month's expense allowance left.`}
        </p>

      </section>

      {/* Transactions */}
      <section className="transactions-panel">

        <div className="section-heading">
          <div>
            <p className="eyebrow">MONEY MOVEMENT</p>
            <h2>Transactions</h2>
          </div>
        </div>

        <TransactionForm
          onAddTransaction={addTransaction}
          editingTransaction={editingTransaction}
          onUpdateTransaction={updateTransaction}
        />

        {/* Search and filter */}
        <div className="transaction-controls">

          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <select
            value={transactionType}
            onChange={(event) => setTransactionType(event.target.value)}
          >
            <option value="all">All transactions</option>
            <option value="income">Income</option>
            <option value="expense">Expenses</option>
          </select>

        </div>

        <TransactionList
          transactions={filteredTransactions}
          onDelete={deleteTransaction}
          onEdit={setEditingTransaction}
        />

        {filteredTransactions.length === 0 && (
          <p className="empty-state">
            No transactions found for this month.
          </p>
        )}

      </section>

      {/* Dashboard note */}
      <p className="dashboard-note">
        Salary entries are automatically created for 2027 and dated on the
        first of each month. Update the date if your actual salary credit date
        is different. Investment values are tracked separately from expenses.
        Your savings figures are based on recorded transactions, not your live
        bank balance.
      </p>

    </main>
  );
}

export default Dashboard;
