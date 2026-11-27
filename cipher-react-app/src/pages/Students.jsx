import { useState, useEffect } from 'react';

import { getStudents } from '../services/api';

function Students() {

    const [students, setStudents] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        getStudents()

            .then(data => {
                setStudents(data);
            })

            .catch(error => {
                setError(error.message);
            })

            .finally(() => {
                setLoading(false);
            });

    }, []);

    if (loading) {
        return <main><div className="status-card" role="status">Loading students...</div></main>;
    }

    if (error) {
        return <main><p className="eyebrow">Student community</p><h1 className="page-title">Our students</h1><div className="status-card error" role="alert">We couldn’t load the student list. {error}</div></main>;
    }

    return (
        <main>
            <p className="eyebrow">Student community</p>
            <h1 className="page-title">Meet our students</h1>
            <p className="page-intro">Get to know the learners building their next chapter at Cipher Academy.</p>
            {students.length > 0 ? (
                <div className="student-grid">
                    {students.map(student => (
                        <article className="student-card" key={student.id}>
                            <h2>{student.name}</h2>
                            <p className="student-detail"><strong>Email</strong> {student.email}</p>
                            <p className="student-detail"><strong>Course</strong> {student.course}</p>
                        </article>
                    ))}
                </div>
            ) : (
                <div className="status-card">There are no students to display yet.</div>
            )}
        </main>
    );

}

export default Students;