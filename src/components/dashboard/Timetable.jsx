
import React, { useState } from 'react';
import { Calendar, Clock, MapPin, User, Info } from 'lucide-react';
import '../StudentDashboard.css';
import { mockStudentData } from '../../data/mockData';

const Timetable = () => {
    // In a real app, this would fetch based on user's semester/dept from context
    const { timetable } = mockStudentData;

    if (!timetable || !timetable.schedule || timetable.schedule.length === 0) {
        return (
            <div className="content-scroll fade-in">
                <div className="page-header">
                    <h1>Weekly Timetable</h1>
                    <p>View your scheduled classes and labs.</p>
                </div>
                <div className="empty-state" style={{
                    textAlign: 'center', padding: '48px', background: '#fff',
                    borderRadius: '16px', border: '1px solid #E5E7EB', marginTop: '24px'
                }}>
                    <Calendar size={48} color="#9CA3AF" style={{ marginBottom: '16px' }} />
                    <h3 style={{ color: '#374151', margin: '0 0 8px 0' }}>No Timetable Available</h3>
                    <p style={{ color: '#6B7280', margin: 0 }}>The timetable for your semester will be published soon.</p>
                </div>
            </div>
        );
    }

    const { semester, dept, section, schedule, timeSlots } = timetable;

    const getPeriodStyle = (subject) => {
        if (subject === 'LUNCH') return { background: '#F3F4F6', color: '#6B7280', fontWeight: 'bold', letterSpacing: '1px', fontSize: '0.8rem', writingMode: 'vertical-rl', textOrientation: 'upright', padding: '8px 4px' };
        if (subject.includes('Lab')) return { background: '#EFF6FF', color: '#1D4ED8', fontWeight: 600, borderLeft: '3px solid #3B82F6' };
        if (subject === 'Free') return { color: '#9CA3AF', fontStyle: 'italic' };
        return { color: '#111827', fontWeight: 500 };
    };

    return (
        <div className="content-scroll fade-in">
            <div className="page-header">
                <h1>Weekly Timetable</h1>
                <p>Semester {semester} • {dept} • Section {section}</p>
            </div>

            <div className="section-card mt-6 slide-up" style={{ padding: '0', overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px', fontSize: '0.9rem' }}>
                        <thead>
                            <tr style={{ background: '#F9FAFB', borderBottom: '2px solid #E5E7EB' }}>
                                <th style={{ padding: '16px', textAlign: 'left', color: '#374151', fontWeight: 700, minWidth: '100px', position: 'sticky', left: 0, background: '#F9FAFB', zIndex: 10 }}>Day / Time</th>
                                {timeSlots.map((slot, index) => (
                                    <th key={index} style={{ padding: '12px', textAlign: 'center', color: '#4B5563', fontWeight: 600, borderLeft: '1px solid #E5E7EB' }}>
                                        {index + 1}<br />
                                        <span style={{ fontSize: '0.75rem', color: '#9CA3AF', fontWeight: 400 }}>{slot}</span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {schedule.map((row, rowIndex) => (
                                <tr key={rowIndex} style={{ borderBottom: '1px solid #F3F4F6' }}>
                                    <td style={{
                                        padding: '16px', color: '#111827', fontWeight: 600,
                                        borderRight: '2px solid #E5E7EB', position: 'sticky', left: 0,
                                        background: '#fff', zIndex: 5
                                    }}>
                                        {row.day}
                                    </td>
                                    {row.periods.map((subject, colIndex) => {
                                        // Simple colspan logic for labs could go here, but simpler grid is safer for now.
                                        // We will render cells individually but style them.
                                        const style = getPeriodStyle(subject);
                                        return (
                                            <td key={colIndex} style={{
                                                padding: '12px', textAlign: 'center', borderLeft: '1px solid #F3F4F6',
                                                height: '60px', ...style
                                            }}>
                                                {subject === 'LUNCH' ? 'LUNCH' : subject}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div style={{ marginTop: '16px', display: 'flex', gap: '24px', fontSize: '0.85rem', color: '#6B7280' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '12px', height: '12px', background: '#EFF6FF', border: '1px solid #3B82F6' }}></div>
                    <span>Lab Sessions (3 Periods)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Clock size={14} />
                    <span>Duration: 50 mins per period</span>
                </div>
            </div>
        </div>
    );
};

export default Timetable;
