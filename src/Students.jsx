import React, { useState, useEffect } from 'react';

const Students = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }
                const data = await response.json();
                // Display only the first 6 users
                setUsers(data.slice(0, 6));
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    if (loading) {
        return (
            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                <h2>Loading...</h2>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ textAlign: 'center', marginTop: '3rem', color: '#e74c3c' }}>
                <h2>Error: {error}</h2>
            </div>
        );
    }

    return (
        <div>
            <h1>Students List</h1>
            <div className="students-grid">
                {users.map((user) => (
                    <div key={user.id} className="student-card">
                        <h3>{user.name}</h3>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Phone:</strong> {user.phone}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Students;
