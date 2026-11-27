import { Link } from "react-router-dom";

function Home(){
    return(
        <main>
            <section className="home-hero">
                <div className="hero-copy">
                    <p className="hero-eyebrow">A brighter way to learn</p>
                    <h1 className="hero-title">A place to learn, grow, and go further.</h1>
                    <p className="hero-description">
                        Welcome to Cipher Academy. Find your courses, get to know our students,
                        and stay connected with our learning community.
                    </p>
                    <Link className="button-link" to="/courses">Explore our courses <span aria-hidden="true">→</span></Link>
                </div>
            </section>

            <section aria-labelledby="welcome-heading">
                <h2 className="section-heading" id="welcome-heading">A thoughtful approach to education</h2>
                <div className="feature-grid">
                    <article className="feature-card">
                        <span className="feature-icon" aria-hidden="true">01</span>
                        <h3>Learning that lasts</h3>
                        <p>Build practical skills through focused courses designed to move you forward.</p>
                    </article>
                    <article className="feature-card">
                        <span className="feature-icon" aria-hidden="true">02</span>
                        <h3>A connected community</h3>
                        <p>Get to know the people learning alongside you and grow together.</p>
                    </article>
                    <article className="feature-card">
                        <span className="feature-icon" aria-hidden="true">03</span>
                        <h3>Support at every step</h3>
                        <p>Have a question? Our team is here to help you find the right next step.</p>
                    </article>
                </div>
            </section>
        </main>
    );
}
export default Home;