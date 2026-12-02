import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

export default function Home() {
    const { user } = useAuth();

    return (
        <div className="public-page">
            <Navbar />

            <main className="home-main">
                {user ? (
                    <section className="welcome-logged">
                        <div>
                            <p className="eyebrow">
                                WELCOME BACK
                            </p>

                            <h1>
                                Smarter insights.
                                <br />
                                <span>Stronger decisions.</span>
                            </h1>

                            <p>
                                Continue managing your finances with FinSight.
                            </p>

                            <Link
                                className="primary-btn"
                                to={
                                    user.role === "admin"
                                        ? "/admin"
                                        : "/dashboard"
                                }
                            >
                                Open Dashboard
                            </Link>
                        </div>

                        <div className="hero-graph" />
                    </section>
                ) : (
                    <>
                        <section className="hero">
                            <div className="hero-copy">
                                <h1>
                                    Smarter Insights.
                                    <br />
                                    <span>Stronger Decisions.</span>
                                </h1>

                                <p>
                                    Track, analyze and grow your finances with
                                    <br />
                                    FinSight – your personal financial intelligence
                                    <br />
                                    dashboard.
                                </p>

                                <div className="hero-actions">
                                    <Link
                                        className="primary-btn"
                                        to="/register"
                                    >
                                        Get Started
                                    </Link>

                                    <Link
                                        className="outline-btn"
                                        to="/about"
                                    >
                                        Learn More
                                    </Link>
                                </div>
                            </div>

                            <div className="hero-graph" />
                        </section>

                        <section className="features">
                            <div className="section-heading">
                                <span />
                                <h2>Key Features</h2>
                                <span />
                            </div>

                            <div className="feature-grid">
                                <article>
                                    <b className="feature-icon">▥</b>
                                    <p>
                                        Track Expenses
                                        <br />
                                        Effortlessly
                                    </p>
                                </article>

                                <article>
                                    <b className="feature-icon">◴</b>
                                    <p>
                                        Visualize Your
                                        <br />
                                        Spending
                                    </p>
                                </article>

                                <article>
                                    <b className="feature-icon">♢</b>
                                    <p>
                                        Plan for a
                                        <br />
                                        Better Tomorrow
                                    </p>
                                </article>
                            </div>
                        </section>
                    </>
                )}
            </main>

            <Footer />
        </div>
    );
}