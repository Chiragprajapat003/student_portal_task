import React, { useState } from 'react';

const AddStudent = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        gender: 'Male'
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);
    const [latestAdded, setLatestAdded] = useState(null);

    const validate = () => {
        let tempErrors = {};
        if (!formData.name.trim()) {
            tempErrors.name = 'Name cannot be empty';
        }
        if (!formData.email.includes('@')) {
            tempErrors.email = 'Email must contain "@"';
        }
        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(formData.phone)) {
            tempErrors.phone = 'Phone must be exactly 10 digits';
        }
        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSuccess(false);

        if (validate()) {
            const studentData = {
                ...formData,
                id: Date.now().toString()
            };

            const existingStudents = JSON.parse(localStorage.getItem('students')) || [];
            const updatedStudents = [...existingStudents, studentData];
            localStorage.setItem('students', JSON.stringify(updatedStudents));

            setSuccess(true);
            setLatestAdded(studentData);

            // Clear form
            setFormData({
                name: '',
                email: '',
                phone: '',
                gender: 'Male'
            });
            setErrors({});
        }
    };

    return (
        <div style={{ maxWidth: '500px', margin: '0 auto' }}>
            <h1>Add Student</h1>

            {success && (
                <div className="success-message">
                    Student added successfully!
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Name</label>
                    <input
                        type="text"
                        name="name"
                        className="form-control"
                        value={formData.name}
                        onChange={handleChange}
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="text"
                        name="email"
                        className="form-control"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="form-group">
                    <label>Phone</label>
                    <input
                        type="text"
                        name="phone"
                        className="form-control"
                        value={formData.phone}
                        onChange={handleChange}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>

                <div className="form-group">
                    <label>Gender</label>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                        <label style={{ display: 'inline', fontWeight: 'normal' }}>
                            <input
                                type="radio"
                                name="gender"
                                value="Male"
                                checked={formData.gender === 'Male'}
                                onChange={handleChange}
                                style={{ marginRight: '0.5rem' }}
                            />
                            Male
                        </label>
                        <label style={{ display: 'inline', fontWeight: 'normal' }}>
                            <input
                                type="radio"
                                name="gender"
                                value="Female"
                                checked={formData.gender === 'Female'}
                                onChange={handleChange}
                                style={{ marginRight: '0.5rem' }}
                            />
                            Female
                        </label>
                    </div>
                </div>

                <button type="submit" className="btn-submit">Submit</button>
            </form>

            {/* Bonus Feature: Display latest added */}
            {latestAdded && (
                <div style={{ marginTop: '2.5rem', borderTop: '1px solid #eee', paddingTop: '1.5rem' }}>
                    <h2>Recently Added</h2>
                    <div className="student-card" style={{ maxWidth: '400px', margin: '0 auto' }}>
                        <h3>{latestAdded.name}</h3>
                        <p><strong>Email:</strong> {latestAdded.email}</p>
                        <p><strong>Phone:</strong> {latestAdded.phone}</p>
                        <p><strong>Gender:</strong> {latestAdded.gender}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AddStudent;
