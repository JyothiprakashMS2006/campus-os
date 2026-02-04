import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { Users, BookOpen, FileText, CheckCircle } from 'lucide-react';
import '../FacultyDashboard.css';

const FacultyOverview = () => {
    const { userName } = useOutletContext();
    return (
        <div className="content-scroll fade-in">
            {/* Welcome Banner */}
            <div className="dashboard-banner">
                <div className="banner-text">
                    <h1>Faculty Dashboard</h1>
                    <p>Welcome, {userName}! You have 3 classes today.</p>
                </div>
                <div className="banner-actions">
                    <button className="action-btn">Mark Attendance</button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-info">
                        <h3>Assigned Classes</h3>
                        <p className="stat-value">4</p>
                        <span className="stat-trend neutral">Semester 5 & 7</span>
                    </div>
                    <div className="stat-icon orange">
                        <BookOpen size={24} />
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-info">
                        <h3>Today's Attendance</h3>
                        <p className="stat-value">Pending</p>
                        <span className="stat-trend negative">Not marked yet</span>
                    </div>
                    <div className="stat-icon blue">
                        <CheckCircle size={24} />
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-info">
                        <h3>Student Requests</h3>
                        <p className="stat-value">8</p>
                        <span className="stat-trend negative">2 New</span>
                    </div>
                    <div className="stat-icon purple">
                        <FileText size={24} />
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-info">
                        <h3>Total Students</h3>
                        <p className="stat-value">145</p>
                        <span className="stat-trend positive">Active</span>
                    </div>
                    <div className="stat-icon green">
                        <Users size={24} />
                    </div>
                </div>
            </div>

            {/* Recent Activity / Classes */}
            {/* Performance Chart Overview */}
            <div className="section-card slide-up" style={{ marginBottom: '24px', animationDelay: '200ms' }}>
                <div className="section-header">
                    <h2>Student Performance Overview</h2>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', height: '150px', gap: '20px', padding: '0 20px 20px 20px' }}>
                    {[65, 72, 68, 85, 78, 92].map((h, i) => (
                        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                            <div className="slide-up" style={{
                                width: '100%',
                                height: `${h}%`,
                                background: 'linear-gradient(to top, #EA580C, #F97316)',
                                borderRadius: '6px 6px 0 0',
                                opacity: 0.9,
                                animationDelay: `${i * 100}ms`
                            }}></div>
                        </div>
                    ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 20px', fontSize: '0.8rem', color: '#6B7280' }}>
                    <span>Sem 1</span><span>Sem 2</span><span>Sem 3</span><span>Sem 4</span><span>Sem 5</span><span>Sem 6</span>
                </div>
            </div>

            {/* Recent Activity / Classes */}
            <div className="info-sections-grid">
                <div className="section-card">
                    <div className="section-header">
                        <h2>Today's Schedule</h2>
                        <button className="view-all">View Calendar</button>
                    </div>
                    <div className="list-items">
                        <div className="list-item">
                            <div className="item-icon orange">
                                <BookOpen size={18} color="#EA580C" />
                            </div>
                            <div className="item-details">
                                <h4>Database Management Systems</h4>
                                <p>10:00 AM - 11:30 AM • CS-A</p>
                            </div>
                            <span className="tag orange">Upcoming</span>
                        </div>
                        <div className="list-item">
                            <div className="item-icon orange">
                                <BookOpen size={18} color="#EA580C" />
                            </div>
                            <div className="item-details">
                                <h4>Data Structures Lab</h4>
                                <p>02:00 PM - 04:00 PM • CS-B</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="section-card">
                    <div className="section-header">
                        <h2>Recent Requests</h2>
                        <button className="view-all">View All</button>
                    </div>
                    <div className="list-items">
                        <div className="list-item">
                            <div className="item-details">
                                <h4>Rahul Verma</h4>
                                <p>Leave Application • Oct 12 - 14</p>
                            </div>
                            <span className="tag" style={{ background: '#FEE2E2', color: '#DC2626' }}>Pending</span>
                        </div>
                        <div className="list-item">
                            <div className="item-details">
                                <h4>Sneha Reddy</h4>
                                <p>Bonafide Certificate</p>
                            </div>
                            <span className="tag" style={{ background: '#DCFCE7', color: '#16A34A' }}>Approved</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FacultyOverview;
