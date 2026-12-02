import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import TransactionTable from "../components/TransactionTable";

export default function Transactions() {
    const [records, setRecords] = useState([]);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [type, setType] = useState("all");
    const [category, setCategory] = useState("all");
    const [categories, setCategories] = useState([]);
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [loading, setLoading] = useState(true);

    const nav = useNavigate();

    const load = () => {
        setLoading(true);

        Promise.all([
            API.get("/api/records"),
            API.get("/api/categories")
        ])
            .then(([r, c]) => {
                setRecords(r.data.records || []);
                setCategories(c.data.categories || []);
            })
            .catch((e) => {
                setError(
                    e.response?.data?.message ||
                    "Unable to fetch records."
                );
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        load();
    }, []);

    const filtered = useMemo(
        () =>
            records.filter((r) => {
                const d = String(r.date).slice(0, 10);

                return (
                    (type === "all" || r.category_type === type) &&
                    (category === "all" ||
                        String(r.category_id) === category) &&
                    (!from || d >= from) &&
                    (!to || d <= to) &&
                    (
                        `${r.description} ${r.category_name}`
                            .toLowerCase()
                            .includes(search.toLowerCase())
                    )
                );
            }),
        [records, type, category, from, to, search]
    );

    const remove = async (id) => {
        if (!window.confirm("Delete this transaction?")) {
            return;
        }

        try {
            await API.delete(`/api/records/${id}`);
            load();
        } catch (e) {
            setError(
                e.response?.data?.message ||
                "Delete failed."
            );
        }
    };

    return (
        <div className="app-shell">
            <Navbar />

            <div className="workspace">
                <Sidebar />

                <main className="workspace-main">
                    <div className="page-title-row">
                        <div>
                            <p className="eyebrow">
                                YOUR FINANCES
                            </p>

                            <h1>Transactions</h1>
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

                    <section className="panel">
                        <div className="filters">
                            <input
                                placeholder="Search description or category"
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                            />

                            <select
                                value={type}
                                onChange={(e) =>
                                    setType(e.target.value)
                                }
                            >
                                <option value="all">
                                    All types
                                </option>

                                <option value="income">
                                    Income
                                </option>

                                <option value="expense">
                                    Expense
                                </option>
                            </select>

                            <select
                                value={category}
                                onChange={(e) =>
                                    setCategory(e.target.value)
                                }
                            >
                                <option value="all">
                                    All categories
                                </option>

                                {categories.map((c) => (
                                    <option
                                        key={c.category_id}
                                        value={c.category_id}
                                    >
                                        {c.name}
                                    </option>
                                ))}
                            </select>

                            <label>
                                From

                                <input
                                    type="date"
                                    value={from}
                                    onChange={(e) =>
                                        setFrom(e.target.value)
                                    }
                                />
                            </label>

                            <label>
                                To

                                <input
                                    type="date"
                                    value={to}
                                    onChange={(e) =>
                                        setTo(e.target.value)
                                    }
                                />
                            </label>
                        </div>

                        {loading ? (
                            <div className="empty-state">
                                Loading transactions...
                            </div>
                        ) : (
                            <TransactionTable
                                records={filtered}
                                onEdit={(r) =>
                                    nav(
                                        `/transactions/${r.record_id}/edit`
                                    )
                                }
                                onDelete={remove}
                            />
                        )}
                    </section>
                </main>
            </div>
        </div>
    );
}