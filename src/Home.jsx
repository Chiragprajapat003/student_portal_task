import React, { useState, useEffect } from 'react';

const Home = () => {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        const storedStudents = JSON.parse(localStorage.getItem('students')) || [];
        setStudents(storedStudents);
    }, []);

    return (
        <div>
            <h1>Student Portal</h1>
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                {students.length === 0 ? (
                    <p style={{ fontSize: '1.2rem', color: '#7f8c8d' }}>No students added yet.</p>
                ) : (
                    <div>
                        <p style={{ fontSize: '1.2rem', color: '#2c3e50', marginBottom: '1rem' }}>
                            Total number of students stored in local storage: <strong>{students.length}</strong>
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
