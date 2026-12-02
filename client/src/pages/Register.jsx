import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

export default function Register() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const { register } = useAuth();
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

        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (form.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        setBusy(true);

        try {
            await register({
                name: form.name,
                email: form.email,
                password: form.password
            });

            nav("/login", {
                state: {
                    registered: true
                }
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to register."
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
                    <h1>Create an Account</h1>

                    <p>Sign up to get started with FinSight</p>

                    <form onSubmit={submit}>
                        <label>
                            Full Name

                            <input
                                name="name"
                                value={form.name}
                                onChange={change}
                                required
                                minLength="2"
                            />
                        </label>

                        <label>
                            Email Address

                            <input
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={change}
                                required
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
                                minLength="8"
                            />
                        </label>

                        <label>
                            Confirm Password

                            <input
                                name="confirmPassword"
                                type="password"
                                value={form.confirmPassword}
                                onChange={change}
                                required
                                minLength="8"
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
                            {busy
                                ? "Creating account..."
                                : "Sign Up"}
                        </button>
                    </form>

                    <small>
                        Already have an account?{" "}
                        <Link to="/login">
                            Login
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