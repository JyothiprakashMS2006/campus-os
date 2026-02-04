import React, { useState } from 'react';
import { FileText, Check, X } from 'lucide-react';
import '../FacultyDashboard.css';

const StudentRequests = () => {
    const [requests, setRequests] = useState([
        { id: 1, student: 'Rahul Verma', type: 'Leave Application', date: 'Oct 12', status: 'Pending', remarks: '' },
        { id: 2, student: 'Priya Sharma', type: 'Bonafide Certificate', date: 'Oct 10', status: 'Approved', remarks: 'Granted' },
        { id: 3, student: 'Amit Patel', type: 'Assignment Extension', date: 'Oct 08', status: 'Rejected', remarks: 'Late submission' },
    ]);

    const [activeRequest, setActiveRequest] = useState(null);
    const [remarkInput, setRemarkInput] = useState('');

    const openAction = (id) => {
        setActiveRequest(id);
        const req = requests.find(r => r.id === id);
        setRemarkInput(req.remarks || '');
    };

    const handleAction = (id, newStatus) => {
        setRequests(requests.map(req => req.id === id ? { ...req, status: newStatus, remarks: remarkInput } : req));
        setActiveRequest(null);
        setRemarkInput('');
    };

    return (
        <div className="content-scroll fade-in">
            <div className="page-header">
                <h1>Student Requests</h1>
                <p>Review and manage student applications.</p>
            </div>

            <div className="list-items mt-6">
                {requests.map((req, index) => (
                    <div key={req.id} className="section-card slide-up" style={{ animationDelay: `${index * 100} ms`, marginBottom: '16px', padding: '20px' }}>
                        <div className="flex-between">
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                <div className="item-icon orange">
                                    <FileText size={20} />
                                </div>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1rem' }}>{req.student}</h3>
                                    <p style={{ margin: 0, color: '#6B7280', fontSize: '0.85rem' }}>{req.type} • {req.date}</p>
                                    {req.status !== 'Pending' && req.remarks && (
                                        <p style={{ margin: '4px 0 0 0', color: '#4B5563', fontSize: '0.85rem', fontStyle: 'italic' }}>"{req.remarks}"</p>
                                    )}
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
                                {req.status === 'Pending' ? (
                                    activeRequest === req.id ? (
                                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                            <input
                                                type="text"
                                                placeholder="Add remarks..."
                                                value={remarkInput}
                                                onChange={(e) => setRemarkInput(e.target.value)}
                                                style={{ padding: '8px', borderRadius: '6px', border: '1px solid #E5E7EB', outline: 'none', fontSize: '0.9rem' }}
                                            />
                                            <button
                                                onClick={() => handleAction(req.id, 'Approved')}
                                                className="tag green" style={{ border: 'none', cursor: 'pointer' }}
                                            >
                                                Approve
                                            </button>
                                            <button
                                                onClick={() => handleAction(req.id, 'Rejected')}
                                                className="tag important" style={{ border: 'none', cursor: 'pointer' }}
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    ) : (
                                        <button onClick={() => openAction(req.id)} style={{ padding: '6px 12px', background: '#FFEDD5', color: '#C2410C', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>
                                            Review
                                        </button>
                                    )
                                ) : (
                                    <span className={`tag ${req.status === 'Approved' ? 'green' : 'important'} `} style={{
                                        background: req.status === 'Approved' ? '#DCFCE7' : '#FEE2E2',
                                        color: req.status === 'Approved' ? '#16A34A' : '#DC2626'
                                    }}>
                                        {req.status}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>        </div>
    );
};

export default StudentRequests;
