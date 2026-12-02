import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

export default function AddTransaction() {
    const { id } = useParams();
    const edit = Boolean(id);
    const nav = useNavigate();

    const [categories, setCategories] = useState([]);

    const [form, setForm] = useState({
        category_id: "",
        amount: "",
        description: "",
        date: new Date().toISOString().slice(0, 10)
    });

    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        API.get("/api/categories")
            .then(({ data }) => {
                setCategories(data.categories || []);
            })
            .catch((e) => {
                setError(
                    e.response?.data?.message ||
                    "Unable to load categories."
                );
            });

        if (edit) {
            API.get(`/api/records/${id}`)
                .then(({ data }) => {
                    const r = data.record;

                    setForm({
                        category_id: String(r.category_id),
                        amount: String(r.amount),
                        description: r.description,
                        date: String(r.date).slice(0, 10)
                    });
                })
                .catch((e) => {
                    setError(
                        e.response?.data?.message ||
                        "Unable to load transaction."
                    );
                });
        }
    }, [id]);

    const submit = async (e) => {
        e.preventDefault();
        setError("");
        setBusy(true);

        try {
            if (edit) {
                await API.put(`/api/records/${id}`, {
                    ...form,
                    category_id: Number(form.category_id),
                    amount: Number(form.amount)
                });
            } else {
                await API.post("/api/records", {
                    ...form,
                    category_id: Number(form.category_id),
                    amount: Number(form.amount)
                });
            }

            nav("/transactions");

        } catch (e) {
            setError(
                e.response?.data?.message ||
                "Unable to save transaction."
            );
        } finally {
            setBusy(false);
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
                                FINANCIAL RECORDS
                            </p>

                            <h1>
                                {edit
                                    ? "Edit Transaction"
                                    : "Add Transaction"}
                            </h1>
                        </div>

                        <Link
                            className="outline-btn"
                            to="/transactions"
                        >
                            Back
                        </Link>
                    </div>

                    <section className="panel form-panel">
                        <form onSubmit={submit}>
                            <label>
                                Category

                                <select
                                    required
                                    value={form.category_id}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            category_id: e.target.value
                                        })
                                    }
                                >
                                    <option value="">
                                        Select category
                                    </option>

                                    {categories.map((c) => (
                                        <option
                                            key={c.category_id}
                                            value={c.category_id}
                                        >
                                            {c.name} ({c.type})
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label>
                                Amount

                                <input
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    required
                                    value={form.amount}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            amount: e.target.value
                                        })
                                    }
                                />
                            </label>

                            <label>
                                Description

                                <input
                                    required
                                    value={form.description}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            description: e.target.value
                                        })
                                    }
                                />
                            </label>

                            <label>
                                Date

                                <input
                                    type="date"
                                    required
                                    value={form.date}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            date: e.target.value
                                        })
                                    }
                                />
                            </label>

                            {error && (
                                <p className="form-error">
                                    {error}
                                </p>
                            )}

                            <button
                                className="primary-btn"
                                disabled={busy}
                            >
                                {busy
                                    ? "Saving..."
                                    : edit
                                        ? "Update Transaction"
                                        : "Save Transaction"}
                            </button>
                        </form>
                    </section>
                </main>
            </div>
        </div>
    );
}