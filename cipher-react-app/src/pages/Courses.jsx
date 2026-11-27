function Courses(){
    return(
        <main>
            <p className="eyebrow">Find your direction</p>
            <h1 className="page-title">Courses to move you forward</h1>
            <p className="page-intro">Explore practical learning paths built to help you develop useful skills and create with confidence.</p>
            <div className="course-grid">
                <article className="course-card">
                    <span className="course-icon" aria-hidden="true">&lt;/&gt;</span>
                    <h2>Web Development</h2>
                    <p>Learn HTML, CSS, JavaScript, and React while building a foundation for the modern web.</p>
                </article>
                <article className="course-card">
                    <span className="course-icon" aria-hidden="true">✳</span>
                    <h2>Software Engineering</h2>
                    <p>Explore programming fundamentals, thoughtful software design, and the craft of building reliable tools.</p>
                </article>
            </div>
        </main>
    );
}
export default Courses;