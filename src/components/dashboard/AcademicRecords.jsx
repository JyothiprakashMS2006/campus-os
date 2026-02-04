import React from 'react';
import { Award, Book, TrendingUp, Download } from 'lucide-react';
import '../StudentDashboard.css';

const AcademicRecords = () => {
    const semesters = [
        { id: 'Sem 1', gpa: 8.5, credits: 24, status: 'Completed' },
        { id: 'Sem 2', gpa: 8.8, credits: 24, status: 'Completed' },
        { id: 'Sem 3', gpa: 9.1, credits: 26, status: 'Completed' },
        { id: 'Sem 4', gpa: 8.9, credits: 26, status: 'In Progress' },
    ];

    const currentGrades = [
        { subject: 'Data Structures', grade: 'A', score: 92 },
        { subject: 'Database Systems', grade: 'A+', score: 96 },
        { subject: 'Operating Systems', grade: 'B+', score: 88 },
        { subject: 'Computer Networks', grade: 'A-', score: 90 },
        { subject: 'Software Engineering', grade: 'B', score: 82 },
    ];

    return (
        <div className="content-scroll fade-in">
            <div className="page-header">
                <h1>Academic Records</h1>
                <p>View your grades, transcripts, and academic performance.</p>
            </div>

            {/* GPA Summary */}
            <div className="gpa-overview-card slide-up">
                <div className="gpa-score">
                    <span className="label">Cumulative GPA</span>
                    <h2 className="score">8.92</h2>
                    <span className="trend">Top 5% of class</span>
                </div>
                <div className="gpa-graph">
                    {/* Simple CSS Bar Graph Visualization */}
                    <div className="graph-bars">
                        {semesters.map((sem, i) => (
                            <div key={i} className="graph-bar-container">
                                <div
                                    className="graph-bar"
                                    style={{ height: `${sem.gpa * 10}%`, animationDelay: `${i * 100}ms` }}
                                    title={`GPA: ${sem.gpa}`}
                                ></div>
                                <span className="graph-label">{sem.id}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Current Semester Grades */}
            <div className="section-card mt-6 slide-up-delay">
                <div className="section-header">
                    <h2>Current Semester Performance</h2>
                    <button className="icon-btn-small"><Download size={18} /></button>
                </div>
                <div className="grades-grid">
                    {currentGrades.map((item, index) => (
                        <div key={index} className="grade-card" style={{ animationDelay: `${index * 100}ms` }}>
                            <div className="grade-header">
                                <h3>{item.subject}</h3>
                                <span className={`grade-badge ${item.grade.startsWith('A') ? 'excellent' : 'good'}`}>
                                    {item.grade}
                                </span>
                            </div>
                            <div className="grade-score">
                                <span className="score-val">{item.score}/100</span>
                                <div className="score-bar">
                                    <div className="score-fill" style={{ width: `${item.score}%` }}></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Semester History */}
            <div className="semester-history mt-6">
                <h3>Semester History</h3>
                <div className="history-list">
                    {semesters.map((sem, i) => (
                        <div key={i} className="history-item slide-in-left" style={{ animationDelay: `${i * 100 + 300}ms` }}>
                            <div className="history-icon">
                                <Book size={20} />
                            </div>
                            <div className="history-details">
                                <h4>{sem.id}</h4>
                                <p>{sem.credits} Credits • {sem.status}</p>
                            </div>
                            <div className="history-gpa">
                                <span>SGPA: {sem.gpa}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AcademicRecords;
