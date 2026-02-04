import React, { useState, useEffect } from 'react';
import { Check, X, FileText, Clock } from 'lucide-react';
import { getRequests, updateRequestStatus } from '../../services/adminService';

const RequestsApprovals = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                const data = await getRequests();

                if (data.length === 0) {
                    // Display Example Data if DB is empty
                    setRequests([
                        { id: 'mock1', type: 'Leave Application', user: 'Rahul Sharma (CSE, Sem 5)', date: '2 hours ago', status: 'Pending', description: 'Medical leave for viral fever.' },
                        { id: 'mock2', type: 'Bonafide Certificate', user: 'Priya Patel (ECE, Sem 3)', date: '5 hours ago', status: 'Pending', description: 'For passport application.' },
                        { id: 'mock3', type: 'Hostel Out Pass', user: 'Amit Kumar (MECH, Sem 7)', date: '1 day ago', status: 'Pending', description: 'Weekend home visit.' },
                        { id: 'mock4', type: 'On-Duty Request', user: 'Sneha Gupta (IT, Sem 5)', date: '1 day ago', status: 'Approved', description: 'Participating in Hackathon.' },
                        { id: 'mock5', type: 'Transcript Request', user: 'Vikram Singh (CSE, Sem 7)', date: '2 days ago', status: 'Rejected', description: 'Applying for masters.' }
                    ]);
                } else {
                    setRequests(data);
                }
            } catch (error) {
                console.error("Failed to fetch requests", error);
            } finally {
                setLoading(false);
            }
        };
        fetchRequests();
    }, []);

    const handleAction = async (id, action) => {
        try {
            // Optimistic update
            setRequests(prev => prev.map(req => req.id === id ? { ...req, status: action } : req));

            // DB Update
            await updateRequestStatus(id, action);
        } catch (error) {
            console.error("Failed to update request", error);
            // Revert on failure would go here
        }
    };

    return (
        <div className="content-scroll fade-in">
            <div className="page-header">
                <h1>Requests & Approvals</h1>
                <p>Manage pending requests from students and faculty.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {requests.map(req => (
                    <div key={req.id} className="card slide-up" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px' }}>
                        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <FileText size={24} color="#6B7280" />
                            </div>
                            <div>
                                <h3 style={{ margin: '0 0 4px 0', fontSize: '1rem', color: '#111827' }}>{req.type}</h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.85rem', color: '#6B7280' }}>
                                    <span>{req.user}</span>
                                    <span>•</span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> {req.date}</span>
                                </div>
                            </div>
                        </div>

                        {req.status === 'Pending' ? (
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button onClick={() => handleAction(req.id, 'Approved')} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', border: 'none', background: '#DCFCE7', color: '#16A34A', fontWeight: 600, cursor: 'pointer' }}>
                                    <Check size={18} /> Approve
                                </button>
                                <button onClick={() => handleAction(req.id, 'Rejected')} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', border: 'none', background: '#FEE2E2', color: '#EF4444', fontWeight: 600, cursor: 'pointer' }}>
                                    <X size={18} /> Reject
                                </button>
                            </div>
                        ) : (
                            <span style={{
                                padding: '6px 16px', borderRadius: '8px', fontWeight: 600, fontSize: '0.9rem',
                                background: req.status === 'Approved' ? '#DCFCE7' : '#FEE2E2',
                                color: req.status === 'Approved' ? '#16A34A' : '#EF4444'
                            }}>
                                {req.status}
                            </span>
                        )}
                    </div>
                ))}

                {requests.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '40px', color: '#9CA3AF' }}>No pending requests.</div>
                )}
            </div>
        </div>
    );
};

export default RequestsApprovals;
