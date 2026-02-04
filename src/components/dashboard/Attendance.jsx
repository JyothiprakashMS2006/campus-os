import React, { useEffect, useState } from 'react';
import { Calendar, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import '../StudentDashboard.css';

const Attendance = () => {
    const [percentage, setPercentage] = useState(0);
    const targetPercentage = 82; // Updated to realistic example

    useEffect(() => {
        let start = 0;
        const duration = 1000;
        const stepTime = Math.abs(Math.floor(duration / targetPercentage));

        const timer = setInterval(() => {
            start += 1;
            setPercentage(start);
            if (start >= Math.floor(targetPercentage)) {
                clearInterval(timer);
                setPercentage(targetPercentage);
            }
        }, stepTime);

        return () => clearInterval(timer);
    }, []);

    const subjects = [
        { name: 'Computer Science', attended: 45, total: 50, color: '#0EA5E9' },
        { name: 'Mathematics', attended: 40, total: 50, color: '#8B5CF6' },
        { name: 'Physics', attended: 35, total: 45, color: '#10B981' },
        { name: 'English', attended: 25, total: 30, color: '#F59E0B' },
    ];

    return (
        <div className="content-scroll fade-in">
            <div className="page-header">
                <h1>Attendance Overview</h1>
                <p>Track your daily attendance and subject-wise performance.</p>
            </div>

            <div className="attendance-stats-row">
                {/* Main Percentage Card */}
                <div className="attendance-main-card">
                    <div className="percentage-circle">
                        <svg viewBox="0 0 36 36" className="circular-chart">
                            <path className="circle-bg"
                                d="M18 2.0845
                                a 15.9155 15.9155 0 0 1 0 31.831
                                a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                            <path className="circle"
                                strokeDasharray={`${percentage}, 100`}
                                d="M18 2.0845
                                a 15.9155 15.9155 0 0 1 0 31.831
                                a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                        </svg>
                        <div className="percentage-text">
                            <span className="number">{percentage}%</span>
                            <span className="label">Overall</span>
                        </div>
                    </div>
                    <div className="attendance-summary">
                        <div className="summary-item">
                            <span className="dot present"></span>
                            <span>Present: 143 Days</span>
                        </div>
                        <div className="summary-item">
                            <span className="dot absent"></span>
                            <span>Absent: 8 Days</span>
                        </div>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="attendance-quick-stats">
                    <div className="quick-stat-card">
                        <div className="icon-box green">
                            <CheckCircle size={24} />
                        </div>
                        <div>
                            <h4>On Track</h4>
                            <p>You are maintaining good attendance.</p>
                        </div>
                    </div>
                    <div className="quick-stat-card">
                        <div className="icon-box orange">
                            <Clock size={24} />
                        </div>
                        <div>
                            <h4>Late Arrivals</h4>
                            <p>3 instances this semester.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Subject Wise Bars */}
            <div className="section-card mt-6">
                <div className="section-header">
                    <h2>Subject-wise Attendance</h2>
                </div>
                <div className="subject-list">
                    {subjects.map((sub, index) => {
                        const subPercent = Math.round((sub.attended / sub.total) * 100);
                        return (
                            <div key={index} className="subject-attendance-item">
                                <div className="subject-info">
                                    <h4>{sub.name}</h4>
                                    <span style={{ color: sub.color }}>{sub.attended}/{sub.total} Classes ({subPercent}%)</span>
                                </div>
                                <div className="progress-bar-bg">
                                    <div
                                        className="progress-bar-fill"
                                        style={{
                                            width: `${subPercent}%`,
                                            backgroundColor: sub.color,
                                            animationDelay: `${index * 100}ms`
                                        }}
                                    ></div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Attendance;
