import React, { useState } from 'react';
import { Download, FileText, BarChart2 } from 'lucide-react';

const ReportsAnalytics = () => {
    const [isGenerating, setIsGenerating] = useState(false);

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
        </div>
    );
};

export default ReportsAnalytics;
