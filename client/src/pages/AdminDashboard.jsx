import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

export default function AdminDashboard() {
    const [users, setUsers] = useState([]);
    const [messages, setMessages] = useState([]);
    const [section, setSection] = useState("overview");
    const [selectedUser, setSelectedUser] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);

        Promise.all([
            API.get("/api/admin/users"),
            API.get("/api/admin/messages")
        ])
            .then(([u, m]) => {
                setUsers(u.data.users || []);
                setMessages(m.data.messages || []);
            })
            .catch(e =>
                setError(
                    e.response?.data?.message ||
                    "Unable to load admin data."
                )
            )
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        load();
    }, []);

    const viewUser = async (id) => {
        try {
            const { data } = await API.get(`/api/admin/users/${id}`);
            setSelectedUser(data.user);
            setSection("user-detail");
        } catch (e) {
            setError(
                e.response?.data?.message ||
                "Unable to fetch user details."
            );
        }
    };

    const setUserStatus = async (u) => {
        try {
            await API.patch(
                `/api/admin/users/${u.user_id}/status`,
                { is_active: !Boolean(u.is_active) }
            );
            load();
        } catch (e) {
            setError(
                e.response?.data?.message ||
                "Could not update user."
            );
        }
    };

    const setMessageStatus = async (m) => {
        try {
            await API.patch(
                `/api/admin/messages/${m.message_id}/status`,
                { status: m.status === "new" ? "read" : "new" }
            );
            load();
        } catch (e) {
            setError(
                e.response?.data?.message ||
                "Could not update message."
            );
        }
    };

    const unread = messages.filter(m => m.status === "new").length;
    const active = users.filter(u => Boolean(u.is_active)).length;

    return (
        <div className="app-shell">
            <Navbar />

            <div className="workspace">
                
                <main className="workspace-main">
                    <div className="page-title-row">
                        <div>
                            <p className="eyebrow">ADMIN DASHBOARD</p>

                            <h1>
                                {section === "overview"
                                    ? "Overview"
                                    : section === "users"
                                        ? "User Management"
                                        : section === "user-detail"
                                            ? "User Details"
                                            : "Contact Messages"}
                            </h1>

                            <p className="muted">
                                A quick summary of users, messages and platform activity.
                            </p>
                        </div>
                    </div>

                    {error && <p className="form-error">{error}</p>}

                    {loading ? (
                        <div className="empty-state">
                            Loading admin dashboard...
                        </div>
                    ) : (
                        <>
                            <div className="admin-tabs">
                                <button
                                    className={section === "overview" ? "selected" : ""}
                                    onClick={() => setSection("overview")}
                                >
                                    Overview
                                </button>

                                <button
                                    className={section === "users" ? "selected" : ""}
                                    onClick={() => setSection("users")}
                                >
                                    User Management
                                </button>

                                <button
                                    className={section === "messages" ? "selected" : ""}
                                    onClick={() => setSection("messages")}
                                >
                                    Contact Messages
                                </button>
                            </div>

                            {section === "overview" ? (
                                <>
                                    <div className="summary-grid admin-summary">
                                        {[
                                            ["Total Users", users.length],
                                            ["Active Users", active],
                                            ["Inactive Users", users.length - active],
                                            ["Unread Messages", unread]
                                        ].map(([t, v]) => (
                                            <article className="summary-card" key={t}>
                                                <p>{t}</p>
                                                <strong>{v}</strong>
                                            </article>
                                        ))}
                                    </div>

                                    <div className="dashboard-grid">
                                        <section className="panel">
                                            <h2>User Activity</h2>
                                            <p className="muted">
                                                Registered accounts on the platform
                                            </p>

                                            <div className="admin-statline">
                                                <span>Active</span>
                                                <b>{active}</b>
                                            </div>

                                            <div className="progress">
                                                <i
                                                    style={{
                                                        width: `${users.length
                                                            ? active / users.length * 100
                                                            : 0}%`
                                                    }}
                                                />
                                            </div>

                                            <div className="admin-statline">
                                                <span>Inactive</span>
                                                <b>{users.length - active}</b>
                                            </div>
                                        </section>

                                        <section className="panel">
                                            <h2>Recent Registrations</h2>

                                            {users.slice(0, 5).map(u => (
                                                <div className="recent-row" key={u.user_id}>
                                                    <div>
                                                        <strong>{u.name}</strong>
                                                        <small>{u.email}</small>
                                                    </div>
                                                    <small>{u.role}</small>
                                                </div>
                                            ))}
                                        </section>
                                    </div>
                                </>
                            ) : section === "user-detail" ? (
                                <section className="panel user-detail">
                                    <h2>User #{selectedUser?.user_id}</h2>

                                    <p>
                                        <span>Name</span>
                                        {selectedUser?.name}
                                    </p>

                                    <p>
                                        <span>Email</span>
                                        {selectedUser?.email}
                                    </p>

                                    <p>
                                        <span>Role</span>
                                        {selectedUser?.role}
                                    </p>

                                    <p>
                                        <span>Account status</span>
                                        {selectedUser?.is_active ? "Active" : "Inactive"}
                                    </p>

                                    <button
                                        className="text-button"
                                        onClick={() => setSection("users")}
                                    >
                                        Back to users
                                    </button>
                                </section>
                            ) : section === "users" ? (
                                <section className="panel">
                                    <div className="table-wrap">
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>ID</th>
                                                    <th>Name</th>
                                                    <th>Email</th>
                                                    <th>Role</th>
                                                    <th>Status</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {users.map(u => (
                                                    <tr key={u.user_id}>
                                                        <td>{u.user_id}</td>
                                                        <td>{u.name}</td>
                                                        <td>{u.email}</td>
                                                        <td>{u.role}</td>
                                                        <td>
                                                            {u.is_active ? "Active" : "Inactive"}
                                                        </td>
                                                        <td>
                                                            <button
                                                                className="text-button"
                                                                onClick={() => viewUser(u.user_id)}
                                                            >
                                                                Details
                                                            </button>

                                                            <button
                                                                className="text-button"
                                                                onClick={() => setUserStatus(u)}
                                                            >
                                                                {u.is_active ? "Deactivate" : "Activate"}
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </section>
                            ) : (
                                <section className="panel">
                                    {messages.length ? (
                                        messages.map(m => (
                                            <article
                                                className="message-card"
                                                key={m.message_id}
                                            >
                                                <div className="message-top">
                                                    <strong>{m.subject}</strong>
                                                    <span className="status-tag">
                                                        {m.status}
                                                    </span>
                                                </div>

                                                <p>{m.message}</p>

                                                <small>
                                                    {m.name} · {m.email} · {String(m.created_at || "").slice(0, 10)}
                                                </small>

                                                <button
                                                    className="text-button"
                                                    onClick={() => setMessageStatus(m)}
                                                >
                                                    {m.status === "new"
                                                        ? "Mark as read"
                                                        : "Mark as new"}
                                                </button>
                                            </article>
                                        ))
                                    ) : (
                                        <div className="empty-state">
                                            No contact messages.
                                        </div>
                                    )}
                                </section>
                            )}
                        </>
                    )}
                </main>
            </div>
        </div>
    );
}
