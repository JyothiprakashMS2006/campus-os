import React from 'react';
import { Layers, Calendar, AlertTriangle } from 'lucide-react';

const AdminAttendance = () => {
    return (
        <div className="content-scroll fade-in">
            <div className="page-header">
                <h1>Attendance Overview</h1>
                <p>Monitor attendance trends across departments and classes.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                {/* Department Wise Attendance */}
                <div className="card slide-up">
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Department-wise Attendance</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {[
                            { dept: 'Computer Science', val: 92, color: '#10B981' },
                            { dept: 'Electronics', val: 85, color: '#3B82F6' },
                            { dept: 'Mechanical', val: 78, color: '#F59E0B' },
                            { dept: 'Civil', val: 88, color: '#8B5CF6' }
                        ].map((d, i) => (
                            <div key={i}>
                                <div className="flex-between" style={{ marginBottom: '8px' }}>
                                    <span style={{ fontWeight: 500, color: '#374151' }}>{d.dept}</span>
                                    <span style={{ fontWeight: 600, color: '#111827' }}>{d.val}%</span>
                                </div>
                                <div style={{ height: '8px', width: '100%', background: '#F3F4F6', borderRadius: '4px' }}>
                                    <div style={{ height: '100%', width: `${d.val}%`, background: d.color, borderRadius: '4px', transition: 'width 1s ease-out' }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Low Attendance Alerts */}
                <div className="card slide-up" style={{ animationDelay: '100ms' }}>
                    <div className="flex-between" style={{ marginBottom: '20px' }}>
                        <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Low Attendance Alerts</h2>
                        <span style={{ fontSize: '0.8rem', color: '#EF4444', background: '#FEE2E2', padding: '4px 10px', borderRadius: '99px', fontWeight: 600 }}>5 Students</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                            { name: 'Rahul Verma', id: 'ECE23B012', val: '45%' },
                            { name: 'Sneha Gupta', id: 'CSE23A005', val: '52%' },
                            { name: 'Amit Singh', id: 'MECH22A101', val: '60%' }
                        ].map((s, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#FEF2F2', borderRadius: '8px', border: '1px solid #FECACA' }}>
                                <AlertTriangle size={20} color="#EF4444" />
                                <div>
                                    <p style={{ margin: '0 0 2px 0', fontSize: '0.9rem', fontWeight: 600, color: '#991B1B' }}>{s.name} ({s.id})</p>
                                    <p style={{ margin: 0, fontSize: '0.8rem', color: '#B91C1C' }}>Attendance: {s.val}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Class Heatmap Simulation */}
            <div className="card slide-up" style={{ animationDelay: '200ms' }}>
                <div className="flex-between" style={{ marginBottom: '20px' }}>
                    <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Class Attendance Heatmap (Today)</h2>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem' }}><div style={{ width: '12px', height: '12px', background: '#DCFCE7', borderRadius: '2px' }}></div> High</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem' }}><div style={{ width: '12px', height: '12px', background: '#FEF3C7', borderRadius: '2px' }}></div> Medium</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem' }}><div style={{ width: '12px', height: '12px', background: '#FEE2E2', borderRadius: '2px' }}></div> Low</div>
                    </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '12px' }}>
                    {/* Simulated Grid of Classes */}
                    {Array.from({ length: 12 }).map((_, i) => {
                        const status = Math.random() > 0.6 ? 'high' : Math.random() > 0.3 ? 'mid' : 'low';
                        const color = status === 'high' ? '#DCFCE7' : status === 'mid' ? '#FEF3C7' : '#FEE2E2';
                        const border = status === 'high' ? '#86EFAC' : status === 'mid' ? '#FCD34D' : '#FCA5A5';
                        return (
                            <div key={i} style={{ padding: '16px', background: color, border: `1px solid ${border}`, borderRadius: '8px', textAlign: 'center' }}>
                                <div style={{ fontWeight: 600, color: '#374151', fontSize: '0.9rem' }}>Class {i + 1}</div>
                                <div style={{ fontSize: '0.8rem', color: '#6B7280' }}>CSE-A</div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
};

export default AdminAttendance;
