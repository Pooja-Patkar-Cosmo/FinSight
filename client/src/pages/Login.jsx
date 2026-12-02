import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const { login } = useAuth();
    const nav = useNavigate();

    const change = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const submit = async (e) => {
        e.preventDefault();
        setError("");
        setBusy(true);

        try {
            const d = await login(form);

            nav(
                d.user.role === "admin"
                    ? "/admin"
                    : "/dashboard"
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to login. Check your connection."
            );
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="public-page">
            <Navbar />

            <main className="auth-layout">
                <section className="auth-panel">
                    <h1>Welcome Back</h1>

                    <p>Login to continue</p>

                    <form onSubmit={submit}>
                        <label>
                            Email Address

                            <input
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={change}
                                required
                                autoComplete="email"
                            />
                        </label>

                        <label>
                            Password

                            <input
                                name="password"
                                type="password"
                                value={form.password}
                                onChange={change}
                                required
                                autoComplete="current-password"
                            />
                        </label>

                        {error && (
                            <p className="form-error">
                                {error}
                            </p>
                        )}

                        <button
                            className="primary-btn full"
                            disabled={busy}
                        >
                            {busy ? "Logging in..." : "Login"}
                        </button>
                    </form>

                    <small>
                        Don't have an account?{" "}
                        <Link to="/register">
                            Sign Up
                        </Link>
                    </small>
                </section>

                <div className="auth-art">
                    <div className="auth-logo">
                        <span className="brand-mark">
                            <i />
                            <i />
                            <i />
                            <b>↗</b>
                        </span>

                        <strong>FinSight</strong>

                        <p>Your Finance. In Sight.</p>
                    </div>
                </div>
            </main>
        </div>
    );
}