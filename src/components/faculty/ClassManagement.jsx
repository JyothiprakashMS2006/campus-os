import React from 'react';
import { BookOpen, Users, Clock, ArrowRight } from 'lucide-react';
import '../FacultyDashboard.css';

const ClassManagement = () => {
    const [expandedClass, setExpandedClass] = React.useState(null);

    const classes = [
        { id: 1, name: 'CSE - 3rd Year - Section A', code: 'CS301', students: 60, time: '10:00 AM - 11:30 AM', room: 'Lecture Hall 4' },
        { id: 2, name: 'CSE - 3rd Year - Section B', code: 'CS301', students: 58, time: '02:00 PM - 04:00 PM', room: 'Lecture Hall 5' },
        { id: 3, name: 'Data Structures - 2nd Year', code: 'CS201', students: 55, time: 'Mon, Wed, Fri', room: 'Lab 1' },
    ];

    const mockStudents = [
        { name: 'Rahul Verma', id: 'CS001', att: '90%' },
        { name: 'Sneha Reddy', id: 'CS002', att: '85%' },
        { name: 'Amit Patel', id: 'CS003', att: '78%' },
    ];

    const toggleExpand = (id) => {
        setExpandedClass(expandedClass === id ? null : id);
    };

    return (
        <div className="content-scroll fade-in">
            <div className="page-header">
                <h1>Class Management</h1>
                <p>View and manage your assigned courses and student batches.</p>
            </div>

            <div className="list-items mt-6">
                {classes.map((cls, index) => (
                    <div key={cls.id} className="section-card slide-up" style={{ animationDelay: `${index * 100}ms`, marginBottom: '16px', transition: 'all 0.3s ease' }}>
                        <div className="section-header">
                            <div>
                                <h2 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{cls.name}</h2>
                                <p style={{ color: '#6B7280', fontSize: '0.9rem', margin: 0 }}>{cls.code} • {cls.room}</p>
                            </div>
                            <button
                                className="action-btn"
                                onClick={() => toggleExpand(cls.id)}
                                style={{ background: expandedClass === cls.id ? '#EA580C' : '#FFEDD5', color: expandedClass === cls.id ? '#fff' : '#EA580C' }}
                            >
                                {expandedClass === cls.id ? 'Hide Details' : 'View Details'}
                            </button>
                        </div>

                        <div className="stats-grid" style={{ marginBottom: expandedClass === cls.id ? '20px' : '0' }}>
                            <div className="stat-card" style={{ padding: '15px' }}>
                                <div className="stat-info">
                                    <h3>Total Students</h3>
                                    <p className="stat-value" style={{ fontSize: '1.2rem' }}>{cls.students}</p>
                                </div>
                                <div className="stat-icon orange">
                                    <Users size={20} />
                                </div>
                            </div>
                            <div className="stat-card" style={{ padding: '15px' }}>
                                <div className="stat-info">
                                    <h3>Schedule</h3>
                                    <p className="stat-value" style={{ fontSize: '1rem', fontWeight: 500 }}>{cls.time}</p>
                                </div>
                                <div className="stat-icon blue">
                                    <Clock size={20} />
                                </div>
                            </div>
                        </div>

                        {/* Expandable Details Section */}
                        {expandedClass === cls.id && (
                            <div className="fade-in" style={{ borderTop: '1px solid #E5E7EB', paddingTop: '16px', marginTop: '16px' }}>
                                <h3 style={{ fontSize: '1rem', marginBottom: '12px', color: '#374151' }}>Enrolled Students</h3>
                                <div className="list-items">
                                    {mockStudents.map((s, i) => (
                                        <div key={i} className="list-item" style={{ background: '#fff', border: '1px solid #F3F4F6' }}>
                                            <div className="item-details">
                                                <h4 style={{ fontSize: '0.9rem' }}>{s.name}</h4>
                                                <p>{s.id}</p>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <span style={{ fontSize: '0.85rem', color: '#6B7280' }}>Attendance</span>
                                                <span style={{ display: 'block', fontWeight: 'bold', color: '#16A34A' }}>{s.att}</span>
                                            </div>
                                        </div>
                                    ))}
                                    <button style={{ width: '100%', padding: '10px', background: '#F9FAFB', border: '1px dashed #D1D5DB', borderRadius: '8px', color: '#6B7280', marginTop: '8px', cursor: 'pointer' }}>
                                        View Full Class List
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ClassManagement;
