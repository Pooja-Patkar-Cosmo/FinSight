import { Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import AddTransaction from "./pages/AddTransaction";
import Reports from "./pages/Reports";

import AdminDashboard from "./pages/AdminDashboard";

function AppRoutes() {
    return (
        <Routes>
            {/* Public Routes */}
            <Route
                path="/"
                element={<Home />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/about"
                element={<About />}
            />

            <Route
                path="/contact"
                element={<Contact />}
            />

            {/* User Protected Routes */}
            <Route element={<ProtectedRoute role="user" />}>
                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />

                <Route
                    path="/transactions"
                    element={<Transactions />}
                />

                <Route
                    path="/transactions/new"
                    element={<AddTransaction />}
                />

                <Route
                    path="/transactions/:id/edit"
                    element={<AddTransaction />}
                />

                <Route path="/reports" element={<Reports/>}/>
                
            </Route>

            {/* Admin Protected Routes */}
            <Route element={<ProtectedRoute role="admin" />}>
                <Route
                    path="/admin"
                    element={<AdminDashboard />}
                />
            </Route>

            {/* 404 Not Found Route */}
            <Route
                path="*"
                element={
                    <main className="not-found">
                        <h1>Page not found</h1>
                        <a href="/">Return Home</a>
                    </main>
                }
            />
        </Routes>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <AppRoutes />
        </AuthProvider>
    );
}