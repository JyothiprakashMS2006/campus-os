import React from 'react';
import { IndianRupee, CreditCard, AlertCircle, History, CheckCircle } from 'lucide-react';
import '../StudentDashboard.css';
import { mockStudentData } from '../../data/mockData';

const FeeDetails = () => {
    const { feeDetails } = mockStudentData;

    if (!feeDetails) {
        return (
            <div className="content-scroll fade-in">
                <div className="page-header">
                    <h1>Fee Details</h1>
                    <p>Track your academic payments and dues.</p>
                </div>
                <div className="empty-state">
                    <IndianRupee size={48} color="#9CA3AF" />
                    <h3>Fee details will be updated soon.</h3>
                </div>
            </div>
        );
    }

    const { summary, breakdown, history, academicYear } = feeDetails;

    return (
        <div className="content-scroll fade-in">
            <div className="page-header">
                <h1>Fee Details</h1>
                <p>Academic Year: {academicYear}</p>
            </div>

            {/* Summary Cards */}
            <div className="fee-summary-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '24px' }}>
                <div className="section-card slide-up" style={{ display: 'flex', alignItems: 'center', gap: '16px', borderLeft: '4px solid #3B82F6' }}>
                    <div className="icon-box" style={{ background: '#EFF6FF', color: '#2563EB', padding: '12px', borderRadius: '12px' }}>
                        <IndianRupee size={28} />
                    </div>
                    <div>
                        <p style={{ margin: 0, color: '#6B7280', fontSize: '0.9rem' }}>Total Fee</p>
                        <h2 style={{ margin: 0, fontSize: '1.5rem', color: '#111827' }}>₹{summary.total.toLocaleString()}</h2>
                    </div>
                </div>

                <div className="section-card slide-up" style={{ display: 'flex', alignItems: 'center', gap: '16px', borderLeft: '4px solid #10B981', animationDelay: '100ms' }}>
                    <div className="icon-box" style={{ background: '#ECFDF5', color: '#059669', padding: '12px', borderRadius: '12px' }}>
                        <CheckCircle size={28} />
                    </div>
                    <div>
                        <p style={{ margin: 0, color: '#6B7280', fontSize: '0.9rem' }}>Paid Amount</p>
                        <h2 style={{ margin: 0, fontSize: '1.5rem', color: '#111827' }}>₹{summary.paid.toLocaleString()}</h2>
                    </div>
                </div>

                <div className="section-card slide-up" style={{ display: 'flex', alignItems: 'center', gap: '16px', borderLeft: '4px solid #EF4444', animationDelay: '200ms' }}>
                    <div className="icon-box" style={{ background: '#FEF2F2', color: '#DC2626', padding: '12px', borderRadius: '12px' }}>
                        <AlertCircle size={28} />
                    </div>
                    <div>
                        <p style={{ margin: 0, color: '#6B7280', fontSize: '0.9rem' }}>Due Amount</p>
                        <h2 style={{ margin: 0, fontSize: '1.5rem', color: '#DC2626' }}>₹{summary.due.toLocaleString()}</h2>
                        <span style={{ fontSize: '0.8rem', color: '#EF4444', fontWeight: 500 }}>Due by {summary.lastDate}</span>
                    </div>
                </div>
            </div>

            {/* Fee Breakdown */}
            <div className="section-card mt-6 slide-up-delay">
                <div className="section-header">
                    <h2>Fee Breakdown</h2>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '16px' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #E5E7EB', background: '#F9FAFB' }}>
                                <th style={{ padding: '12px 16px', textAlign: 'left', color: '#4B5563', fontWeight: 600 }}>Component</th>
                                <th style={{ padding: '12px 16px', textAlign: 'right', color: '#4B5563', fontWeight: 600 }}>Amount (₹)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {breakdown.map((item, index) => (
                                <tr key={item.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                                    <td style={{ padding: '12px 16px', color: '#111827' }}>{item.component}</td>
                                    <td style={{ padding: '12px 16px', textAlign: 'right', color: '#111827', fontWeight: 500 }}>{item.amount.toLocaleString()}</td>
                                </tr>
                            ))}
                            <tr style={{ background: '#F9FAFB', fontWeight: 700 }}>
                                <td style={{ padding: '12px 16px', color: '#111827' }}>Total Payable</td>
                                <td style={{ padding: '12px 16px', textAlign: 'right', color: '#111827' }}>{summary.total.toLocaleString()}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Payment History */}
            <div className="section-card mt-6 slide-up-delay" style={{ animationDelay: '400ms' }}>
                <div className="section-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <History size={20} color="#6B7280" />
                        <h2>Payment History</h2>
                    </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '16px' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #E5E7EB' }}>
                                <th style={{ padding: '12px 16px', textAlign: 'left', color: '#4B5563', fontWeight: 600 }}>Semester</th>
                                <th style={{ padding: '12px 16px', textAlign: 'left', color: '#4B5563', fontWeight: 600 }}>Date</th>
                                <th style={{ padding: '12px 16px', textAlign: 'left', color: '#4B5563', fontWeight: 600 }}>Status</th>
                                <th style={{ padding: '12px 16px', textAlign: 'right', color: '#4B5563', fontWeight: 600 }}>Amount Paid</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map((record) => (
                                <tr key={record.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                                    <td style={{ padding: '12px 16px', color: '#111827', fontWeight: 500 }}>{record.semester}</td>
                                    <td style={{ padding: '12px 16px', color: '#6B7280' }}>{record.date}</td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{
                                            padding: '4px 12px', borderRadius: '16px', fontSize: '0.85rem', fontWeight: 500,
                                            background: '#DEF7EC', color: '#03543F'
                                        }}>
                                            {record.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 16px', textAlign: 'right', color: '#111827' }}>₹{record.amount.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default FeeDetails;
