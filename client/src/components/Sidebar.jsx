import { NavLink } from "react-router-dom";

export default function Sidebar({ admin = false }) {
    const items = admin
        ? [
            ["Overview", "/admin"],
            ["User Management", "/admin/users"],
            ["Contact Messages", "/admin/messages"]
        ]
        : [
            ["Dashboard", "/dashboard"],
            ["Transactions", "/transactions"],
            ["Add Transaction", "/transactions/new"],
            ["Reports & Analytics","/reports"]
        ];

    return (
        <aside className="sidebar">
            <div className="side-label">
                {admin ? "ADMIN PANEL" : "FINANCIAL SPACE"}
            </div>

            {items.map(([name, path]) => (
                <NavLink
                    key={path}
                    to={path}
                    end={path === "/admin"}
                >
                    {name}
                </NavLink>
            ))}
        </aside>
    );
}