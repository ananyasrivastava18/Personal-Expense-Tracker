import { useEffect, useState } from "react";

const initialInvestments = [
  { id: 1, name: "Stocks", amount: 150000 },
  { id: 2, name: "SIP / Mutual Funds", amount: 170000 },
  { id: 3, name: "PPF", amount: 90000 },
];

const investmentOptions = [
  "Stocks",
  "SIP / Mutual Funds",
  "PPF",
  "EPF",
  "Fixed Deposit",
  "Gold",
  "Other",
];

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function InvestmentTracker() {
  const [investments, setInvestments] = useState(() => {
    try {
      const saved = localStorage.getItem("investments");
      return saved ? JSON.parse(saved) : initialInvestments;
    } catch (error) {
      console.error("Could not load investments:", error);
      return initialInvestments;
    }
  });

  const [name, setName] = useState("Stocks");
  const [amount, setAmount] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("investments", JSON.stringify(investments));
  }, [investments]);

  const totalInvestments = investments.reduce(
    (total, investment) => total + Number(investment.amount),
    0
  );

  function handleSubmit(event) {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount < 0) {
      alert("Please enter a valid investment value.");
      return;
    }

    if (editingId !== null) {
      setInvestments((previous) =>
        previous.map((investment) =>
          investment.id === editingId
            ? { ...investment, name, amount: numericAmount }
            : investment
        )
      );
      setEditingId(null);
    } else {
      setInvestments((previous) => [
        ...previous,
        {
          id: Date.now(),
          name,
          amount: numericAmount,
        },
      ]);
    }

    setName("Stocks");
    setAmount("");
  }

  function handleEdit(investment) {
    setEditingId(investment.id);
    setName(investment.name);
    setAmount(String(investment.amount));
  }

  function handleDelete(id) {
    setInvestments((previous) =>
      previous.filter((investment) => investment.id !== id)
    );

    if (editingId === id) {
      setEditingId(null);
      setName("Stocks");
      setAmount("");
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setName("Stocks");
    setAmount("");
  }

  return (
    <section className="investment-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR WEALTH</p>
          <h2>Investment Portfolio</h2>
        </div>
        <span className="investment-count">
          {investments.length} investments
        </span>
      </div>

      <div className="investment-total">
        <span>Total portfolio value</span>
        <strong>{formatCurrency(totalInvestments)}</strong>
        <p>Combined value of your recorded investments</p>
      </div>

      <div className="investment-list">
        {investments.map((investment) => {
          const percentage =
            totalInvestments > 0
              ? (investment.amount / totalInvestments) * 100
              : 0;

          return (
            <div className="investment-row" key={investment.id}>
              <div className="investment-details">
                <div>
                  <strong>{investment.name}</strong>
                  <p>{percentage.toFixed(1)}% of portfolio</p>
                </div>

                <strong>{formatCurrency(investment.amount)}</strong>
              </div>

              <div className="investment-progress">
                <div
                  style={{ width: `${percentage}%` }}
                  className="investment-progress-fill"
                />
              </div>

              <div className="investment-actions">
                <button
                  type="button"
                  className="text-button"
                  onClick={() => handleEdit(investment)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="text-button delete-button"
                  onClick={() => handleDelete(investment.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}

        {investments.length === 0 && (
          <p className="empty-state">No investments added yet.</p>
        )}
      </div>

      <div className="investment-form-panel">
        <h3>{editingId !== null ? "Update investment" : "Add investment"}</h3>

        <form className="investment-form" onSubmit={handleSubmit}>
          <select
            value={name}
            onChange={(event) => setName(event.target.value)}
          >
            {investmentOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="Current value (₹)"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            required
          />

          <button type="submit" className="primary-button">
            {editingId !== null ? "Save changes" : "Add investment"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              className="secondary-button"
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}
        </form>
      </div>
    </section>
  );
}

export default InvestmentTracker;