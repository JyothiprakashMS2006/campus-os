import React, { useState } from 'react';
import { CheckCircle, XCircle, Calendar, Users, Save } from 'lucide-react';
import '../FacultyDashboard.css';

const AttendanceOverview = () => {
    const [view, setView] = useState('overview'); // overview, mark
    const [selectedClass, setSelectedClass] = useState('');
    const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
    const [submissionStatus, setSubmissionStatus] = useState(null); // null, success
    const [showStats, setShowStats] = useState(false);

    React.useEffect(() => {
        // Trigger animation after mount
        const timer = setTimeout(() => setShowStats(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const classes = [
        { id: 'c1', name: 'CSE - 3rd Year - Sec A', students: 60 },
        { id: 'c2', name: 'CSE - 3rd Year - Sec B', students: 58 },
        { id: 'c3', name: 'Data Structures - 2nd Year', students: 55 },
    ];

    // Mock student list generator
    const generateStudents = (count) => {
        return Array.from({ length: count }, (_, i) => ({
            id: `RN${101 + i}`,
            name: `Student Name ${i + 1}`,
            status: 'Present' // Default
        }));
    };

    const [students, setStudents] = useState([]);

    const handleClassSelect = (clsId) => {
        const cls = classes.find(c => c.id === clsId);
        setSelectedClass(cls);
        setStudents(generateStudents(cls.students));
        setView('mark');
        setSubmissionStatus(null);
    };

    const toggleAttendance = (id) => {
        setStudents(students.map(s =>
            s.id === id ? { ...s, status: s.status === 'Present' ? 'Absent' : 'Present' } : s
        ));
    };

    const submitAttendance = () => {
        // Simulate API call
        setTimeout(() => {
            setSubmissionStatus('success');
            setTimeout(() => {
                setView('overview');
                setSubmissionStatus(null);
            }, 2000);
        }, 800);
    };

    const getStats = () => {
        const present = students.filter(s => s.status === 'Present').length;
        const total = students.length;
        return { present, absent: total - present, percent: Math.round((present / total) * 100) };
    };

    return (
        <div className="content-scroll fade-in">
            {view === 'overview' ? (
                <>
                    <div className="page-header">
                        <h1>Attendance Overview</h1>
                        <p>Track student attendance trends and mark daily registers.</p>
                    </div>

                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-info">
                                <h3>Average Attendance</h3>
                                <p className="stat-value">88.5%</p>
                                <span className="stat-trend positive">Last 7 Days</span>
                            </div>
                            <div className="stat-icon green">
                                <CheckCircle size={24} />
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-info">
                                <h3>Absentees Today</h3>
                                <p className="stat-value">12</p>
                                <span className="stat-trend negative">Across 2 classes</span>
                            </div>
                            <div className="stat-icon orange">
                                <XCircle size={24} />
                            </div>
                        </div>
                    </div>

                    <div className="section-card slide-up">
                        <div className="section-header">
                            <h2>Attendance Distribution</h2>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-end', height: '150px', gap: '40px', paddingLeft: '10px' }}>
                            {/* Label Y-Axis could be here but keeping it minimal */}
                            {[
                                { label: '< 75%', count: 12, color: '#EF4444', height: '40%' },
                                { label: '75% - 90%', count: 45, color: '#F59E0B', height: '80%' },
                                { label: '> 90%', count: 28, color: '#10B981', height: '60%' }
                            ].map((bar, idx) => (
                                <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ width: '100%', maxWidth: '60px', height: '100%', display: 'flex', alignItems: 'flex-end', background: '#F3F4F6', borderRadius: '8px' }}>
                                        <div style={{
                                            width: '100%',
                                            height: showStats ? bar.height : '0%',
                                            background: bar.color,
                                            borderRadius: '8px',
                                            transition: 'height 1s cubic-bezier(0.4, 0, 0.2, 1)',
                                            transitionDelay: `${idx * 150}ms`
                                        }}></div>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <span style={{ display: 'block', fontWeight: 700, fontSize: '1.1rem' }}>{bar.count}</span>
                                        <span style={{ fontSize: '0.8rem', color: '#6B7280' }}>{bar.label}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="section-card slide-up">
                        <div className="section-header">
                            <h2>Mark Attendance</h2>
                        </div>
                        <div className="list-items">
                            {classes.map((cls) => (
                                <div key={cls.id} className="list-item" style={{ cursor: 'pointer' }} onClick={() => handleClassSelect(cls.id)}>
                                    <div className="item-icon orange">
                                        <Users size={20} />
                                    </div>
                                    <div className="item-details">
                                        <h4>{cls.name}</h4>
                                        <p>{cls.students} Students • Tap to Mark</p>
                                    </div>
                                    <button className="action-btn" style={{ background: '#FFEDD5', color: '#EA580C' }}>Mark Now</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            ) : (
                <div className="slide-up">
                    <div className="page-header flex-between">
                        <div>
                            <h1>Marking: {selectedClass.name}</h1>
                            <p className="flex items-center gap-2" style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '4px' }}>
                                <Calendar size={16} /> {attendanceDate}
                            </p>
                        </div>
                        <button onClick={() => setView('overview')} style={{ background: 'none', border: 'none', color: '#6B7280', cursor: 'pointer' }}>Cancel</button>
                    </div>

                    {/* Stats bar */}
                    <div className="section-card" style={{ marginBottom: '20px', padding: '15px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontWeight: 600, color: '#374151' }}>Summary:</span>
                            <div style={{ display: 'flex', gap: '20px' }}>
                                <span style={{ color: '#16A34A' }}>Present: {getStats().present}</span>
                                <span style={{ color: '#DC2626' }}>Absent: {getStats().absent}</span>
                                <span style={{ fontWeight: 'bold' }}>{getStats().percent}%</span>
                            </div>
                        </div>
                        <div style={{ height: '6px', width: '100%', background: '#E5E7EB', borderRadius: '3px', marginTop: '10px', overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${getStats().percent}%`, background: '#16A34A', transition: 'width 0.3s ease' }}></div>
                        </div>
                    </div>

                    {submissionStatus === 'success' ? (
                        <div className="fade-in" style={{ padding: '40px', textAlign: 'center', background: '#DCFCE7', borderRadius: '16px', color: '#166534' }}>
                            <CheckCircle size={48} style={{ margin: '0 auto 16px' }} />
                            <h2>Attendance Submitted Successfully!</h2>
                            <p>Redirecting to overview...</p>
                        </div>
                    ) : (
                        <>
                            <div className="list-items">
                                {students.map((student) => (
                                    <div key={student.id} className="list-item"
                                        onClick={() => toggleAttendance(student.id)}
                                        style={{
                                            cursor: 'pointer',
                                            background: student.status === 'Absent' ? '#FEF2F2' : '#fff',
                                            border: student.status === 'Absent' ? '1px solid #FECACA' : '1px solid #F3F4F6'
                                        }}
                                    >
                                        <div className="item-details">
                                            <h4>{student.name}</h4>
                                            <p>{student.id}</p>
                                        </div>
                                        <div onClick={(e) => { e.stopPropagation(); toggleAttendance(student.id); }} style={{ cursor: 'pointer' }}>
                                            {student.status === 'Present' ? (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#16A34A', background: '#DCFCE7', padding: '6px 12px', borderRadius: '20px', fontWeight: 600 }}>
                                                    <CheckCircle size={16} /> Present
                                                </div>
                                            ) : (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#DC2626', background: '#FEE2E2', padding: '6px 12px', borderRadius: '20px', fontWeight: 600 }}>
                                                    <XCircle size={16} /> Absent
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div style={{ position: 'sticky', bottom: '20px', left: '0', right: '0', textAlign: 'center', marginTop: '20px' }}>
                                <button className="action-btn" onClick={submitAttendance} style={{ padding: '12px 32px', fontSize: '1rem', boxShadow: '0 4px 12px rgba(234, 88, 12, 0.3)', width: 'auto' }}>
                                    <Save size={18} style={{ marginRight: '8px' }} /> Submit Attendance
                                </button>
                            </div>
                        </>
                    )}
                </div>
            )
            }
        </div >
    );
};

export default AttendanceOverview;
