function Contact(){
    return(
        <main>
            <p className="eyebrow">We’re here to help</p>
            <h1 className="page-title">Let’s keep in touch</h1>
            <p className="page-intro">Reach out with questions about our courses, student community, or getting started at Cipher Academy.</p>
            <div className="contact-grid">
                <section className="contact-card">
                    <span className="contact-icon" aria-hidden="true">@</span>
                    <h2>Email us</h2>
                    <p><a href="mailto:info@cipher.com">info@cipher.com</a></p>
                </section>
                <section className="contact-card">
                    <span className="contact-icon" aria-hidden="true">↗</span>
                    <h2>Call us</h2>
                    <p><a href="tel:+254000000">+254 000 000</a></p>
                </section>
                <section className="contact-card">
                    <span className="contact-icon" aria-hidden="true">⌖</span>
                    <h2>Visit us</h2>
                    <p>Nairobi, Kenya</p>
                </section>
            </div>
        </main>
    );
}
export default Contact;