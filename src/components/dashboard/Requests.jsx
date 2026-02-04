import React, { useState } from 'react';
import { FileText, Clock, CheckCircle, XCircle, Plus, Info } from 'lucide-react';
import NewRequestModal from './NewRequestModal';
import '../StudentDashboard.css';

const Requests = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [requests, setRequests] = useState([
        { id: 1, type: 'Leave Application', date: 'Oct 05, 2026', status: 'Approved', reason: 'Medical Emergency' },
        { id: 2, type: 'Bonafide Certificate', date: 'Oct 01, 2026', status: 'Pending', reason: 'Passport Application' },
        { id: 3, type: 'Hostel Out Pass', date: 'Sep 28, 2026', status: 'Rejected', reason: 'Late Submission' },
        { id: 4, type: 'Transcript Request', date: 'Sep 15, 2026', status: 'Approved', reason: 'Higher Studies' },
    ]);

    const handleNewRequest = (formData) => {
        const newRequest = {
            id: requests.length + 1,
            type: formData.type,
            date: new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }),
            status: 'Pending',
            reason: formData.description.slice(0, 30) + (formData.description.length > 30 ? '...' : '') // Summary
        };
        setRequests([newRequest, ...requests]);
        setIsModalOpen(false);
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Approved': return <CheckCircle size={18} className="text-green-500" />;
            case 'Rejected': return <XCircle size={18} className="text-red-500" />;
            default: return <Clock size={18} className="text-orange-500" />;
        }
    };

    const getStatusClass = (status) => {
        switch (status) {
            case 'Approved': return 'status-approved';
            case 'Rejected': return 'status-rejected';
            default: return 'status-pending';
        }
    };

    return (
        <div className="content-scroll fade-in">
            <div className="page-header flex-between">
                <div>
                    <h1>Applications & Requests</h1>
                    <p>Manage your leave, certificates, and administrative requests.</p>
                </div>
                <button className="action-btn primary" onClick={() => setIsModalOpen(true)}>
                    <Plus size={18} /> New Request
                </button>
            </div>

            <div className="requests-container mt-6">
                {requests.map((req, index) => (
                    <div key={req.id} className="request-card slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                        <div className="request-icon">
                            <FileText size={24} />
                        </div>
                        <div className="request-info">
                            <h3>{req.type}</h3>
                            <p className="request-meta">Submitted on {req.date} • {req.reason}</p>
                        </div>
                        <div className={`request-status ${getStatusClass(req.status)}`}>
                            {getStatusIcon(req.status)}
                            <span>{req.status}</span>
                        </div>
                    </div>
                ))}
            </div>

            <NewRequestModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleNewRequest}
            />
        </div>
    );
};

export default Requests;
