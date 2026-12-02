import { useCallback, useEffect, useMemo, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import SummaryCard from "../components/SummaryCard";
import API, { getApiErrorMessage } from "../services/api";
import { formatDisplayDate } from "../utils/date";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

export default function Reports() {
  const [summary, setSummary] = useState(null);
  const [monthly, setMonthly] = useState([]);
  const [recent, setRecent] = useState([]);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [range, setRange] = useState("all");

  const loadReport = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [summaryRes, monthlyRes, recentRes, recordsRes] = await Promise.all([
        API.get("/api/dashboard/summary"),
        API.get("/api/dashboard/monthly-summary"),
        API.get("/api/dashboard/recent-transactions"),
        API.get("/api/records"),
      ]);
      setSummary(summaryRes.data);
      setMonthly(monthlyRes.data.monthlySummary || []);
      setRecent(recentRes.data.transactions || []);
      setRecords(recordsRes.data.records || []);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, "Unable to load financial reports."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadReport(); }, [loadReport]);

  const visibleMonthly = useMemo(() => {
    if (range === "all") return monthly;
    const count = Number(range);
    return monthly.slice(-count);
  }, [monthly, range]);

  const chartData = useMemo(() => ({
    labels: visibleMonthly.map((item) => item.month),
    datasets: [
      {
        label: "Income",
        data: visibleMonthly.map((item) => Number(item.totalIncome) || 0),
        backgroundColor: "#39B879",
        borderRadius: 3,
        borderSkipped: false,
        maxBarThickness: 22,
        categoryPercentage: 0.68,
        barPercentage: 0.78,
      },
      {
        label: "Expenses",
        data: visibleMonthly.map((item) => Number(item.totalExpenses) || 0),
        backgroundColor: "#91B99D",
        borderRadius: 3,
        borderSkipped: false,
        maxBarThickness: 22,
        categoryPercentage: 0.68,
        barPercentage: 0.78,
      },
    ],
  }), [visibleMonthly]);

  const expenseByCategory = useMemo(() => {
    const totals = new Map();
    records.forEach((record) => {
      if (record.category_type !== "expense") return;
      const label = record.category_name || "Uncategorised";
      totals.set(label, (totals.get(label) || 0) + Number(record.amount || 0));
    });
    return [...totals.entries()].sort((a, b) => b[1] - a[1]);
  }, [records]);

  const transactionCount = records.length;
  const averageTransaction = transactionCount
    ? records.reduce((sum, record) => sum + Number(record.amount || 0), 0) / transactionCount
    : 0;

  const chartOptions = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    animation: false,
    interaction: { mode: "index", intersect: false },
    layout: { padding: { top: 6, right: 8, bottom: 0, left: 0 } },
    plugins: {
      legend: {
        position: "top",
        align: "end",
        labels: {
          color: "#D7DED8",
          usePointStyle: true,
          pointStyle: "rectRounded",
          boxWidth: 8,
          boxHeight: 8,
          padding: 16,
          font: { size: 11, family: "inherit" },
        },
      },
      tooltip: {
        backgroundColor: "#151B17",
        borderColor: "#2A352D",
        borderWidth: 1,
        titleColor: "#F0F3EF",
        bodyColor: "#D7DED8",
        padding: 10,
        displayColors: true,
        callbacks: {
          label: (context) => `${context.dataset.label}: ${money(context.raw)}`,
        },
      },
    },
    scales: {
      x: {
        border: { display: false },
        grid: { display: false },
        ticks: { color: "#929C94", font: { size: 10 }, maxRotation: 0 },
      },
      y: {
        beginAtZero: true,
        border: { display: false, dash: [3, 4] },
        grid: { color: "rgba(146, 156, 148, 0.13)", drawTicks: false },
        ticks: {
          color: "#929C94",
          padding: 9,
          font: { size: 10 },
          callback: (value) => `₹${Number(value).toLocaleString("en-IN")}`,
        },
      },
    },
  }), []);

  return (
    <div className="app-shell report-shell">
      <div className="no-print"><Navbar /></div>
      <div className="workspace report-workspace">
        <div className="no-print"><Sidebar /></div>
        <main className="workspace-main report-page">
          <div className="page-title-row no-print report-title-row">
            <div>
              <p className="eyebrow">FINANCIAL INSIGHTS</p>
              <h1>Reports &amp; Analytics</h1>
              <p className="muted">A consolidated view of your income, expenses and financial activity.</p>
            </div>
            <div className="report-actions">
              <button className="outline-btn" type="button" onClick={loadReport} disabled={loading}>Refresh</button>
              <button className="primary-btn" type="button" onClick={() => window.print()}>Print Report</button>
            </div>
          </div>

          <header className="print-report-heading">
            <div>
              <p className="eyebrow">FINSIGHT · FINANCIAL REPORT</p>
              <h1>Reports &amp; Analytics</h1>
              <p>Generated on {new Intl.DateTimeFormat("en-IN", { dateStyle: "long" }).format(new Date())}</p>
            </div>
            <span className="print-brand">FinSight</span>
          </header>

          {error && <p className="form-error" role="alert">{error}</p>}
          {loading ? <div className="empty-state" role="status">Preparing your report...</div> : (
            <>
              <section className="summary-grid report-summary-grid">
                <SummaryCard label="Total Income" value={summary?.totalIncome} />
                <SummaryCard label="Total Expenses" value={summary?.totalExpenses} />
                <SummaryCard label="Net Balance" value={summary?.balance} />
                <SummaryCard label="Profit Margin" value={`${summary?.profitMargin ?? 0}%`} currency={false} />
              </section>

              <section className="panel report-chart-panel">
                <div className="panel-heading report-panel-heading">
                  <div>
                    <h2>Monthly Income vs Expenses</h2>
                    <p className="muted">Compare monthly financial performance.</p>
                  </div>
                  <select className="no-print report-range" aria-label="Chart period" value={range} onChange={(event) => setRange(event.target.value)}>
                    <option value="all">All available months</option>
                    <option value="6">Last 6 months</option>
                    <option value="3">Last 3 months</option>
                  </select>
                </div>
                {visibleMonthly.length ? (
                  <div className="report-chart">
                    <Bar data={chartData} options={chartOptions} />
                  </div>
                ) : <div className="empty-state">Add financial transactions to generate a monthly chart.</div>}
              </section>

              <div className="dashboard-grid report-detail-grid">
                <section className="panel report-breakdown-panel">
                  <div className="report-section-heading">
                    <h2>Expense Breakdown</h2>
                    <span className="muted">By category</span>
                  </div>
                  {expenseByCategory.length ? expenseByCategory.map(([categoryName, amount]) => (
                    <div className="report-breakdown-row" key={categoryName}>
                      <span>{categoryName}</span><strong>{money(amount)}</strong>
                    </div>
                  )) : <div className="empty-state">No expense records available.</div>}
                </section>
                <section className="panel report-activity-panel">
                  <div className="report-section-heading">
                    <h2>Activity Summary</h2>
                    <span className="muted">All records</span>
                  </div>
                  <div className="report-breakdown-row"><span>Total transactions</span><strong>{transactionCount}</strong></div>
                  <div className="report-breakdown-row"><span>Average transaction</span><strong>{money(averageTransaction)}</strong></div>
                  <div className="report-breakdown-row"><span>Net balance</span><strong>{money(summary?.balance)}</strong></div>
                  <div className="report-breakdown-row"><span>Profit margin</span><strong>{summary?.profitMargin ?? 0}%</strong></div>
                </section>
              </div>

              <section className="panel report-recent-panel">
                <div className="panel-heading">
                  <div><h2>Recent Transactions</h2><p className="muted">Latest recorded activity</p></div>
                  <span className="report-record-count">{recent.length} records</span>
                </div>
                {recent.length ? (
                  <div className="table-wrap">
                    <table>
                      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Type</th><th className="amount-cell">Amount</th></tr></thead>
                      <tbody>{recent.map((record) => (
                        <tr key={record.record_id}>
                          <td>{formatDisplayDate(record.date)}</td>
                          <td>{record.description}</td>
                          <td>{record.category_name}</td>
                          <td className="report-type-cell">{record.category_type}</td>
                          <td className={`amount-cell ${record.category_type === "income" ? "positive" : "negative"}`}>{money(record.amount)}</td>
                        </tr>
                      ))}</tbody>
                    </table>
                  </div>
                ) : <div className="empty-state">No transactions to display.</div>}
              </section>
            </>
          )}
          <footer className="report-footnote">FinSight · Your Finance. In Sight.</footer>
        </main>
      </div>
    </div>
  );
}
