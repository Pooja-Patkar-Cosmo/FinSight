
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
    return (
        <div className="public-page">
            <Navbar />

            <main className="split-page">
                <section className="split-copy">
                    <p className="eyebrow">ABOUT US</p>

                    <h1>
                        Built for Smarter
                        <br />
                        <span>Business Finance</span>
                    </h1>

                    <p>
                        FinSight is a simple and intuitive financial management
                        platform that helps small businesses and independent
                        entrepreneurs track income and expenses, analyze
                        performance and make informed financial decisions with
                        clarity and confidence.
                    </p>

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

            <Footer />
        </div>
    );
}
