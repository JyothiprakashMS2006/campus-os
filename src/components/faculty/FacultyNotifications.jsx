import React, { useState, useEffect } from 'react';
import { Bell, Info, AlertCircle } from 'lucide-react';
import '../FacultyDashboard.css';
import { getNotifications } from '../../services/adminService';

const FacultyNotifications = () => {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        const fetchNotifs = async () => {
            const defaults = [
                { id: 1, title: 'Exam Schedule Published', msg: 'Mid-term schedule has been released.', time: '2 hours ago', type: 'info' },
                { id: 2, title: 'Department Meeting', msg: 'Staff meeting at 4 PM in Conf Room.', time: '5 hours ago', type: 'alert' },
                { id: 3, title: 'Leave Policy Update', msg: 'New leave policy effective from next month.', time: '1 day ago', type: 'info' }
            ];

            try {
                const data = await getNotifications('faculty');
                if (data.length > 0) {
                    setNotifications(data);
                } else {
                    setNotifications(defaults);
                }
            } catch (error) {
                setNotifications(defaults);
            }
        };
        fetchNotifs();
    }, []);

    return (
        <div className="content-scroll fade-in">
            <div className="page-header">
                <h1>Notifications</h1>
            </div>
            <div className="list-items">
                {notifications.map((n) => (
                    <div key={n.id} className="section-card slide-up" style={{ padding: '20px', marginBottom: '16px' }}>
                        <div style={{ display: 'flex', gap: '16px' }}>
                            <div className={`stat-icon ${n.type === 'alert' ? 'orange' : 'blue'}`} style={{ width: '40px', height: '40px' }}>
                                {n.type === 'alert' ? <AlertCircle size={20} /> : <Info size={20} />}
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1rem', margin: '0 0 4px 0' }}>{n.title}</h3>
                                <p style={{ margin: 0, color: '#4B5563' }}>{n.msg}</p>
                                <span style={{ fontSize: '0.75rem', color: '#9CA3AF', marginTop: '8px', display: 'block' }}>{n.time}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FacultyNotifications;
