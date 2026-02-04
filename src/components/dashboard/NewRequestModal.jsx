import React, { useState } from 'react';
import { X } from 'lucide-react';
import '../StudentDashboard.css';

const NewRequestModal = ({ isOpen, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({
        type: 'Leave Application',
        subject: '',
        description: ''
    });

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
        setFormData({ type: 'Leave Application', subject: '', description: '' }); // Reset
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content scale-in">
                <div className="modal-header">
                    <h2>New Application</h2>
                    <button className="close-btn" onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="request-form">
                    <div className="form-group">
                        <label>Request Type</label>
                        <select
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        >
                            <option>Leave Application</option>
                            <option>Bonafide Certificate</option>
                            <option>Hostel Out Pass</option>
                            <option>Transcript Request</option>
                            <option>On-Duty Request</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Subject</label>
                        <input
                            type="text"
                            placeholder="e.g., Medical Leave for 2 days"
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Description / Reason</label>
                        <textarea
                            rows="4"
                            placeholder="Provide details about your request..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            required
                        ></textarea>
                    </div>

                    <div className="form-actions">
                        <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn-primary">Submit Request</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NewRequestModal;
