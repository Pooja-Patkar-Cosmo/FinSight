import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import SummaryCard from "../components/SummaryCard";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
    const { user } = useAuth();

    const [summary, setSummary] = useState(null);
    const [recent, setRecent] = useState([]);
    const [monthly, setMonthly] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);

        Promise.all([
            API.get("/api/dashboard/summary"),
            API.get("/api/dashboard/recent-transactions"),
            API.get("/api/dashboard/monthly-summary")
        ])
            .then(([s, r, m]) => {
                setSummary(s.data);
                setRecent(r.data.transactions || []);
                setMonthly(m.data.monthlySummary || []);
            })
            .catch((e) => {
                setError(
                    e.response?.data?.message ||
                    "Unable to load dashboard data."
                );
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        load();
    }, []);

    return (
        <div className="app-shell">
            <Navbar />

            <div className="workspace">
                <Sidebar />

                <main className="workspace-main">
                    <div className="page-title-row">
                        <div>
                            <p className="eyebrow">
                                FINANCIAL OVERVIEW
                            </p>

                            <h1>
                                Welcome back, {user?.name?.split(" ")[0]}!
                            </h1>

                            <p className="muted">
                                Here's your financial overview.
                            </p>
                        </div>

                        <Link
                            className="primary-btn"
                            to="/transactions/new"
                        >
                            + Add Transaction
                        </Link>
                    </div>

                    {error && (
                        <p className="form-error">
                            {error}
                        </p>
                    )}

                    {loading ? (
                        <div className="empty-state">
                            Loading your dashboard...
                        </div>
                    ) : (
                        <>
                            <div className="summary-grid">
                                <SummaryCard
                                    label="Total Balance"
                                    value={summary?.balance}
                                />

                                <SummaryCard
                                    label="Total Income"
                                    value={summary?.totalIncome}
                                />

                                <SummaryCard
                                    label="Total Expenses"
                                    value={summary?.totalExpenses}
                                />

                                <SummaryCard
                                    label="Profit Margin"
                                    value={`${summary?.profitMargin ?? 0}%`}
                                    currency={false}
                                />
                            </div>

                            <div className="dashboard-grid">
                                <section className="panel">
                                    <div className="panel-heading">
                                        <h2>Spending Overview</h2>
                                        <span className="muted">
                                            Monthly
                                        </span>
                                    </div>

                                    {monthly.length ? (
                                        <div className="bar-chart">
                                            {monthly.map((m) => (
                                                <div
                                                    className="bar-group"
                                                    key={m.month}
                                                >
                                                    <div className="bar-pair">
                                                        <i
                                                            style={{
                                                                height: `${Math.max(
                                                                    4,
                                                                    Math.min(
                                                                        100,
                                                                        m.totalIncome /
                                                                            Math.max(
                                                                                ...monthly.map(
                                                                                    (x) => x.totalIncome
                                                                                ),
                                                                                1
                                                                            ) *
                                                                            100
                                                                    )
                                                                )}%`
                                                            }}
                                                        />

                                                        <i
                                                            style={{
                                                                height: `${Math.max(
                                                                    4,
                                                                    Math.min(
                                                                        100,
                                                                        m.totalExpenses /
                                                                            Math.max(
                                                                                ...monthly.map(
                                                                                    (x) => x.totalIncome
                                                                                ),
                                                                                1
                                                                            ) *
                                                                            100
                                                                    )
                                                                )}%`
                                                            }}
                                                        />
                                                    </div>

                                                    <small>
                                                        {m.month}
                                                    </small>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="empty-state">
                                            Add transactions to see your
                                            monthly overview.
                                        </div>
                                    )}
                                </section>

                                <section className="panel">
                                    <div className="panel-heading">
                                        <h2>Recent Transactions</h2>

                                        <Link to="/transactions">
                                            View all
                                        </Link>
                                    </div>

                                    {recent.length ? (
                                        recent.map((r) => (
                                            <div
                                                className="recent-row"
                                                key={r.record_id}
                                            >
                                                <div>
                                                    <strong>
                                                        {r.description}
                                                    </strong>

                                                    <small>
                                                        {r.category_name} ·{" "}
                                                        {String(r.date).slice(0, 10)}
                                                    </small>
                                                </div>

                                                <b
                                                    className={
                                                        r.category_type === "income"
                                                            ? "positive"
                                                            : "negative"
                                                    }
                                                >
                                                    {r.category_type === "income"
                                                        ? "+"
                                                        : "−"}
                                                    ₹
                                                    {Number(
                                                        r.amount
                                                    ).toLocaleString("en-IN")}
                                                </b>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="empty-state">
                                            No recent transactions.
                                        </div>
                                    )}
                                </section>
                            </div>
                        </>
                    )}
                </main>
            </div>
        </div>
    );
}