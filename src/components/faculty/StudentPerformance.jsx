import React from 'react';
import { TrendingUp, BarChart2, Award, AlertCircle } from 'lucide-react';
import '../FacultyDashboard.css';

const StudentPerformance = () => {
    return (
        <div className="content-scroll fade-in">
            <div className="page-header">
                <h1>Student Performance</h1>
                <p>Analyze academic trends and assessment results.</p>
            </div>

            {/* Overview Stats */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-info">
                        <h3>Class Average</h3>
                        <p className="stat-value">76%</p>
                        <span className="stat-trend positive">+2.4% vs last exam</span>
                    </div>
                    <div className="stat-icon orange">
                        <TrendingUp size={24} />
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-info">
                        <h3>Top Scorers</h3>
                        <p className="stat-value">12</p>
                        <span className="stat-trend neutral">Scored &gt; 90%</span>
                    </div>
                    <div className="stat-icon green">
                        <Award size={24} />
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-info">
                        <h3>Needs Attention</h3>
                        <p className="stat-value">5</p>
                        <span className="stat-trend negative">Scored &lt; 40%</span>
                    </div>
                    <div className="stat-icon red" style={{ background: '#FEE2E2', color: '#DC2626' }}>
                        <AlertCircle size={24} />
                    </div>
                </div>
            </div>

            {/* Performance Chart Placeholder using CSS */}
            <div className="section-card" style={{ marginBottom: '24px' }}>
                <div className="section-header">
                    <h2>Grade Distribution</h2>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', height: '200px', gap: '20px', padding: '0 20px 20px 20px' }}>
                    {[
                        { label: 'A', h: '35%', count: 18, color: '#16A34A' },
                        { label: 'B+', h: '50%', count: 25, color: '#65A30D' },
                        { label: 'B', h: '40%', count: 20, color: '#FACC15' },
                        { label: 'C', h: '25%', count: 12, color: '#F97316' },
                        { label: 'D', h: '15%', count: 8, color: '#EF4444' },
                        { label: 'F', h: '10%', count: 5, color: '#DC2626' },
                    ].map((bar, i) => (
                        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                            <div className="tooltip-container" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                                <div className="slide-up" style={{
                                    width: '100%',
                                    height: bar.h,
                                    background: bar.color,
                                    borderRadius: '8px 8px 0 0',
                                    opacity: 0.9,
                                    animationDelay: `${i * 100}ms`,
                                    position: 'relative',
                                    cursor: 'pointer'
                                }}>
                                    <div style={{
                                        position: 'absolute', top: '-25px', width: '100%',
                                        textAlign: 'center', fontSize: '0.8rem', fontWeight: 700,
                                        color: '#374151'
                                    }}>{bar.count}</div>
                                </div>
                            </div>
                            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#4B5563' }}>{bar.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Student List Table */}
            <div className="section-card">
                <div className="section-header">
                    <h2>Recent Assessment: Mid-Term Exam</h2>
                </div>
                <div className="list-items">
                    {[
                        { name: 'Rahul Verma', id: 'CS101', score: 92, grade: 'A' },
                        { name: 'Sneha Reddy', id: 'CS102', score: 88, grade: 'B+' },
                        { name: 'Amit Patel', id: 'CS105', score: 74, grade: 'B' },
                        { name: 'Priya Sharma', id: 'CS108', score: 45, grade: 'D' },
                    ].map((student, index) => (
                        <div key={index} className="list-item" style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                <div className="activity-avatar" style={{ background: '#F3F4F6', color: '#4B5563' }}>
                                    {student.name.charAt(0)}
                                </div>
                                <div className="item-details">
                                    <h4 style={{ fontSize: '1rem' }}>{student.name}</h4>
                                    <p>ID: {student.id}</p>
                                </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <span style={{ display: 'block', fontSize: '1.1rem', fontWeight: 700, color: '#111827' }}>{student.score}%</span>
                                <span className={`tag ${student.grade === 'A' || student.grade === 'B+' ? 'green' : student.grade === 'D' ? 'important' : 'orange'}`}>
                                    Grade: {student.grade}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StudentPerformance;
