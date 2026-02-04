import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { Users, BookOpen, FileText, Calendar, GraduationCap } from 'lucide-react';
import '../StudentDashboard.css';

const DashboardOverview = () => {
    const context = useOutletContext();
    // Default values to prevent crash if context is missing
    const { userName = 'Student', setShowReportModal = () => console.warn('Modal not connected') } = context || {};

    if (!context) {
        console.warn('DashboardOverview: useOutletContext returned null. Component might be rendered outside of StudentDashboard.');
    }

    return (
        <div className="content-scroll fade-in">
            {/* Welcome Banner */}
            <div className="dashboard-banner">
                <div className="banner-text">
                    <h1>Dashboard Overview</h1>
                    <p>Welcome back, {userName}! Here's what's happening today at CampusOS.</p>
                </div>
                <div className="banner-actions">
                    <button className="action-btn primary" onClick={() => setShowReportModal(true)}>Generate Report</button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-info">
                        <h3>Attendance</h3>
                        <p className="stat-value">94.2%</p>
                        <span className="stat-trend positive">↗ +2.1% vs last month</span>
                    </div>
                    <div className="stat-icon purple">
                        <Users size={24} />
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-info">
                        <h3>Active Courses</h3>
                        <p className="stat-value">6</p>
                        <span className="stat-trend neutral">In Progress</span>
                    </div>
                    <div className="stat-icon blue">
                        <BookOpen size={24} />
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-info">
                        <h3>Assignments</h3>
                        <p className="stat-value">12</p>
                        <span className="stat-trend warning">3 Pending</span>
                    </div>
                    <div className="stat-icon orange">
                        <FileText size={24} />
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-info">
                        <h3>Upcoming Exams</h3>
                        <p className="stat-value">2</p>
                        <span className="stat-trend negative">Next: Oct 15</span>
                    </div>
                    <div className="stat-icon red">
                        <Calendar size={24} />
                    </div>
                </div>
            </div>

            {/* Content Sections */}
            <div className="info-sections-grid">
                {/* Announcements */}
                <div className="section-card">
                    <div className="section-header">
                        <h2>Announcements & Events</h2>
                        <button className="view-all">View all</button>
                    </div>
                    <div className="list-items">
                        <div className="list-item">
                            <div className="item-icon blue-bg">
                                <BookOpen size={18} />
                            </div>
                            <div className="item-details">
                                <h4>Mid-Term Exams Schedule Released</h4>
                                <p>Oct 15, 2026</p>
                            </div>
                            <span className="tag blue">Exam</span>
                        </div>

                        <div className="list-item">
                            <div className="item-icon green-bg">
                                <Users size={18} />
                            </div>
                            <div className="item-details">
                                <h4>Parent-Teacher Conference</h4>
                                <p>Oct 20, 2026</p>
                            </div>
                            <span className="tag green">Event</span>
                        </div>

                        <div className="list-item">
                            <div className="item-icon purple-bg">
                                <GraduationCap size={18} />
                            </div>
                            <div className="item-details">
                                <h4>Annual Sports Day Registration</h4>
                                <p>Oct 25, 2026</p>
                            </div>
                            <span className="tag purple">Event</span>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="section-card">
                    <div className="section-header">
                        <h2>Recent Activities</h2>
                        <button className="view-all">View all</button>
                    </div>
                    <div className="activity-list">
                        <div className="activity-item">
                            <div className="activity-avatar">JD</div>
                            <div className="activity-content">
                                <p><strong>You</strong> submitted <strong>Physics Assignment</strong></p>
                                <span className="time">2 hours ago</span>
                            </div>
                        </div>
                        <div className="activity-item">
                            <div className="activity-avatar fa">LB</div>
                            <div className="activity-content">
                                <p><strong>Library</strong> approved book request <strong>"Intro to AI"</strong></p>
                                <span className="time">5 hours ago</span>
                            </div>
                        </div>
                        <div className="activity-item">
                            <div className="activity-avatar ad">AD</div>
                            <div className="activity-content">
                                <p><strong>Admin</strong> updated your <strong>Attendance Record</strong></p>
                                <span className="time">1 day ago</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardOverview;
