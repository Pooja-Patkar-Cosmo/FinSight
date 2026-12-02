import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Brand() {
    return (
        <Link className="brand" to="/">
            <span className="brand-mark">
                <i />
                <i />
                <i />
                <b>↗</b>
            </span>
            <span>FinSight</span>
        </Link>
    );
}

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const links = user
        ? [
            ["Home", "/"],
            [
                "Dashboard",
                user.role === "admin" ? "/admin" : "/dashboard"
            ],
            ["About", "/about"],
            ["Contact us", "/contact"]
        ]
        : [
            ["Home", "/"],
            ["Dashboard", "/dashboard"],
            ["About", "/about"],
            ["Contact us", "/contact"],
            ["Login", "/login"]
        ];

    return (
        <header className="topbar">
            <Brand />

            <nav className="nav-links">
                {links.map(([label, path]) => (
                    <NavLink
                        key={label}
                        to={path}
                        end={path === "/"}
                    >
                        {label}
                    </NavLink>
                ))}

                {user ? (
                    <button
                        className="nav-pill"
                        onClick={() => {
                            logout();
                            navigate("/");
                        }}
                    >
                        Logout
                    </button>
                ) : (
                    <Link className="nav-pill" to="/register">
                        Sign Up
                    </Link>
                )}
            </nav>
        </header>
    );
}