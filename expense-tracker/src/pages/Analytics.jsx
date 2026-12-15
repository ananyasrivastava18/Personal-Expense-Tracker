
import { useMemo, useState, useEffect } from "react";

const YEAR = 2027;

const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function Analytics() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("transactions");
      setTransactions(saved ? JSON.parse(saved) : []);
    } catch (error) {
      console.error("Could not load analytics:", error);
    }
  }, []);

  const monthlyData = useMemo(() => {
    return months.map((month, index) => {
      const monthNumber = String(index + 1).padStart(2, "0");
      const monthKey = `${YEAR}-${monthNumber}`;

      const monthTransactions = transactions.filter((transaction) =>
        transaction.date?.startsWith(monthKey)
      );

      const income = monthTransactions
        .filter((transaction) => transaction.type === "income")
        .reduce((total, transaction) => total + Number(transaction.amount), 0);

      const expenses = monthTransactions
        .filter((transaction) => transaction.type === "expense")
        .reduce((total, transaction) => total + Number(transaction.amount), 0);

      return {
        month,
        income,
        expenses,
        savings: income - expenses,
      };
    });
  }, [transactions]);

  const totalExpenses = monthlyData.reduce(
    (total, item) => total + item.expenses, 0
  );

  const totalSavings = monthlyData.reduce(
    (total, item) => total + item.savings, 0
  );

  const averageExpenses = totalExpenses / 12;

  const highestExpenseMonth = monthlyData.reduce(
    (highest, current) =>
      current.expenses > highest.expenses ? current : highest,
    monthlyData[0]
  );

  const maxExpense = Math.max(
    1,
    ...monthlyData.map((item) => item.expenses)
  );

  const maxSavings = Math.max(
    1,
    ...monthlyData.map((item) => Math.abs(item.savings))
  );

  return (
    <main className="analytics-page">

      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">UNDERSTAND YOUR MONEY</p>
          <h1>Financial Analytics</h1>
          <p className="subheading">
            Track your spending and savings trends throughout 2027.
          </p>
        </div>

        <div className="year-badge">
          Financial year {YEAR}
        </div>
      </div>

      {/* Analytics summary */}

      <section className="analytics-summary">

        <article className="analytics-summary-card">
          <span>Total annual spending</span>
          <strong>{formatCurrency(totalExpenses)}</strong>
        </article>

        <article className="analytics-summary-card">
          <span>Total net savings</span>
          <strong className={totalSavings >= 0 ? "positive" : "negative"}>
            {formatCurrency(totalSavings)}
          </strong>
        </article>

        <article className="analytics-summary-card">
          <span>Average monthly spending</span>
          <strong>{formatCurrency(averageExpenses)}</strong>
        </article>

        <article className="analytics-summary-card">
          <span>Highest spending month</span>
          <strong>{highestExpenseMonth.month}</strong>
          <small>{formatCurrency(highestExpenseMonth.expenses)}</small>
        </article>

      </section>

      {/* Monthly spending graph */}

      <section className="analytics-panel">

        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPENSE TRENDS</p>
            <h2>Monthly Spending</h2>
          </div>
          <span className="chart-unit">Amount in ₹</span>
        </div>

        <div className="bar-chart">
          {monthlyData.map((item) => {
            const height = (item.expenses / maxExpense) * 100;

            return (
              <div className="chart-column" key={item.month}>
                <span className="chart-value">
                  {item.expenses > 0
                    ? formatCurrency(item.expenses)
                    : "—"}
                </span>

                <div className="chart-bar-area">
                  <div
                    className="chart-bar expense-bar"
                    style={{
                      height: `${height}%`,
                      minHeight: item.expenses > 0 ? "4px" : "0",
                    }}
                    title={`${item.month}: ${formatCurrency(item.expenses)}`}
                  />
                </div>

                <span className="chart-month">{item.month}</span>
              </div>
            );
          })}
        </div>

        <p className="chart-note">
          Compare your expenses across all 12 months to identify spending patterns.
        </p>

      </section>

      {/* Monthly savings graph */}

      <section className="analytics-panel">

        <div className="section-heading">
          <div>
            <p className="eyebrow">SAVINGS TRENDS</p>
            <h2>Monthly Net Savings</h2>
          </div>
          <span className="chart-unit">Amount in ₹</span>
        </div>

        <div className="bar-chart">
          {monthlyData.map((item) => {
            const height = (Math.abs(item.savings) / maxSavings) * 100;

            return (
              <div className="chart-column" key={item.month}>
                <span className={`chart-value ${
                  item.savings < 0 ? "negative" : ""
                }`}>
                  {item.savings !== 0
                    ? formatCurrency(item.savings)
                    : "—"}
                </span>

                <div className="chart-bar-area">
                  <div
                    className={`chart-bar ${
                      item.savings < 0 ? "negative-bar" : "savings-bar"
                    }`}
                    style={{
                      height: `${height}%`,
                      minHeight: item.savings !== 0 ? "4px" : "0",
                    }}
                    title={`${item.month}: ${formatCurrency(item.savings)}`}
                  />
                </div>

                <span className="chart-month">{item.month}</span>
              </div>
            );
          })}
        </div>

        <p className="chart-note">
          Net savings = monthly income minus monthly expenses.
          Red bars indicate months where expenses exceeded income.
        </p>

      </section>

      {/* Monthly data table */}

      <section className="analytics-panel">

        <div className="section-heading">
          <div>
            <p className="eyebrow">MONTH-BY-MONTH DETAILS</p>
            <h2>Financial Breakdown</h2>
          </div>
        </div>

        <div className="analytics-table-wrapper">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Income</th>
                <th>Expenses</th>
                <th>Net savings</th>
              </tr>
            </thead>

            <tbody>
              {monthlyData.map((item) => (
                <tr key={item.month}>
                  <td>{item.month} 2027</td>
                  <td className="positive">
                    {formatCurrency(item.income)}
                  </td>
                  <td className="negative">
                    {formatCurrency(item.expenses)}
                  </td>
                  <td className={item.savings >= 0 ? "positive" : "negative"}>
                    {formatCurrency(item.savings)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </section>

      <p className="dashboard-note">
        Analytics are calculated from transactions saved in your browser.
        Future automatic salary entries are included in the calculations.
      </p>

    </main>
  );
}

export default Analytics;
