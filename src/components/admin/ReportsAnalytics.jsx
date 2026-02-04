import React, { useState } from 'react';
import { Download, FileText, BarChart2 } from 'lucide-react';

const ReportsAnalytics = () => {
    const [isGenerating, setIsGenerating] = useState(false);
    const [showStats, setShowStats] = useState(false);

    React.useEffect(() => {
        // Trigger animation after component mount
        const timer = setTimeout(() => setShowStats(true), 200);
        return () => clearTimeout(timer);
    }, []);

    const handleGenerate = () => {
        setIsGenerating(true);
        setTimeout(() => setIsGenerating(false), 2000);
    };

    return (
        <div className="content-scroll fade-in">
            <div className="page-header">
                <h1>Reports & Analytics</h1>
                <p>Generate detailed reports on system performance and data.</p>
            </div>

            <div className="card" style={{ maxWidth: '600px', margin: '0 0 32px 0' }}>
                <h2 style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Generate New Report</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: '#374151' }}>Report Type</label>
                        <select style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #D1D5DB', fontSize: '0.95rem' }}>
                            <option>Student Performance Report</option>
                            <option>Attendance Summary</option>
                            <option>Faculty Workload Report</option>
                            <option>Department Analytics</option>
                        </select>
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: '#374151' }}>Date Range</label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                            <input type="date" style={{ padding: '10px', borderRadius: '8px', border: '1px solid #D1D5DB' }} />
                            <input type="date" style={{ padding: '10px', borderRadius: '8px', border: '1px solid #D1D5DB' }} />
                        </div>
                    </div>
                    <button onClick={handleGenerate} className="btn-primary" style={{ marginTop: '8px', justifyContent: 'center' }}>
                        {isGenerating ? 'Generating...' : 'Generate Report'}
                    </button>
                </div>
            </div>


            {/* Department Analytics */}
            <div className="card slide-up" style={{ margin: '0 0 32px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h2 style={{ fontSize: '1.2rem', color: '#111827', margin: 0 }}>Department Performance</h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#6B7280' }}>
                        <BarChart2 size={16} /> Average GPA
                    </div>
                </div>

                <div className="dept-stats" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {[
                        { name: 'Computer Science (CSE)', gpa: 8.4, color: '#0EA5E9' },
                        { name: 'Electronics (ECE)', gpa: 7.9, color: '#8B5CF6' },
                        { name: 'Mechanical (MECH)', gpa: 7.5, color: '#F59E0B' }
                    ].map((dept, i) => (
                        <div key={i} style={{ display: 'grid', gridTemplateColumns: '150px 1fr 50px', alignItems: 'center', gap: '16px' }}>
                            <span style={{ fontWeight: 500, color: '#374151', fontSize: '0.9rem' }}>{dept.name}</span>
                            <div style={{ height: '12px', background: '#F3F4F6', borderRadius: '6px', overflow: 'hidden' }}>
                                <div style={{
                                    height: '100%',
                                    width: showStats ? `${dept.gpa * 10}%` : '0%',
                                    background: dept.color,
                                    borderRadius: '6px',
                                    transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)',
                                    transitionDelay: `${i * 150}ms`
                                }}></div>
                            </div>
                            <span style={{ fontWeight: 700, color: '#111827' }}>{dept.gpa}</span>
                        </div>
                    ))}
                </div>
            </div>

            <h2 style={{ fontSize: '1.2rem', marginBottom: '16px', color: '#111827' }}>Recent Reports</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                {['Student Performance - CSE', 'Attendance Summary - Jan', 'Faculty Workload - Q1'].map((report, i) => (
                    <div key={i} className="card slide-up" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', animationDelay: `${i * 100}ms` }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ padding: '10px', background: '#F0F9FF', borderRadius: '8px', color: '#0EA5E9' }}><FileText size={20} /></div>
                            <span style={{ fontWeight: 500, color: '#374151' }}>{report}</span>
                        </div>
                        <button className="icon-btn" title="Download PDF"><Download size={18} /></button>
                    </div>
                ))}
            </div>
        </div >
    );
};

export default ReportsAnalytics;
