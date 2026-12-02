import { useState } from "react";

import Navbar from "../components/Navbar";
import API from "../services/api";

export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [status, setStatus] = useState("");
    const [busy, setBusy] = useState(false);

    const change = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const submit = async (e) => {
        e.preventDefault();
        setBusy(true);
        setStatus("");

        try {
            const { data } = await API.post("/api/contact", form);

            setStatus(
                data.message || "Message sent successfully."
            );

            setForm({
                name: "",
                email: "",
                subject: "",
                message: ""
            });

        } catch (err) {
            setStatus(
                err.response?.data?.message ||
                "Unable to send message."
            );
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="public-page">
            <Navbar />

            <main className="split-page contact-page">
                <section className="split-copy">
                    <p className="eyebrow">
                        CONTACT US
                    </p>

                    <h1>Get in Touch</h1>

                    <p>
                        Have a question, suggestion or need support?
                        We'd love to hear from you.
                    </p>

                    <form
                        className="contact-form"
                        onSubmit={submit}
                    >
                        <div className="form-row">
                            <input
                                name="name"
                                placeholder="Your Name"
                                value={form.name}
                                onChange={change}
                                required
                            />

                            <input
                                name="email"
                                type="email"
                                placeholder="Your Email"
                                value={form.email}
                                onChange={change}
                                required
                            />
                        </div>

                        <input
                            name="subject"
                            placeholder="Subject"
                            value={form.subject}
                            onChange={change}
                            required
                        />

                        <textarea
                            name="message"
                            placeholder="Your Message"
                            value={form.message}
                            onChange={change}
                            required
                            rows="5"
                        />

                        {status && (
                            <p
                                className={
                                    status.includes("success")
                                        ? "form-success"
                                        : "form-error"
                                }
                            >
                                {status}
                            </p>
                        )}

                        <button
                            className="primary-btn"
                            disabled={busy}
                        >
                            {busy
                                ? "Sending..."
                                : "Send Message ↗"}
                        </button>
                    </form>
                </section>

                <aside className="about-art">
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
                </aside>
            </main>
        </div>
    );
}