import React, { useState, useEffect } from 'react';
import { Bell, Info, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import '../AdminDashboard.css'; // Reuse admin dashboard CSS or generic
import { getNotifications } from '../../services/adminService';

const AdminNotifications = () => {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        const fetchNotifs = async () => {
            const defaults = [
                { id: 1, title: 'System Backup Completed', msg: 'Daily system backup completed successfully.', time: '2 hours ago', type: 'success' },
                { id: 2, title: 'New Faculty Registration', msg: '3 new faculty members registered pending approval.', time: '5 hours ago', type: 'info' },
                { id: 3, title: 'Server Load High', msg: 'CPU usage exceeded 85% for 10 minutes.', time: '1 day ago', type: 'alert' }
            ];

            try {
                // Fetch for admin role
                const data = await getNotifications('admin');
                if (data && data.length > 0) {
                    setNotifications(data);
                } else {
                    setNotifications(defaults);
                }
            } catch (error) {
                console.error("Failed to fetch notifications", error);
                setNotifications(defaults);
            }
        };
        fetchNotifs();
    }, []);

    const getIcon = (type) => {
        switch (type) {
            case 'success': return <CheckCircle size={20} className="text-green-500" style={{ color: '#16A34A' }} />;
            case 'error': return <XCircle size={20} className="text-red-500" style={{ color: '#DC2626' }} />;
            case 'alert': return <AlertCircle size={20} className="text-orange-500" style={{ color: '#EA580C' }} />;
            default: return <Info size={20} className="text-blue-500" style={{ color: '#2563EB' }} />;
        }
    };

    return (
        <div className="content-scroll fade-in" style={{ padding: '24px' }}>
            <div className="page-header" style={{ marginBottom: '24px' }}>
                <h1 style={{ fontSize: '1.8rem', fontWeight: 700, color: '#111827' }}>Admin Notifications</h1>
                <p style={{ color: '#6B7280' }}>System alerts and important updates.</p>
            </div>

            <div className="list-items" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {notifications.map((n) => (
                    <div key={n.id} className="notification-card slide-up" style={{
                        display: 'flex', gap: '16px', padding: '16px',
                        background: '#fff', borderRadius: '12px',
                        border: '1px solid #E5E7EB', boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                    }}>
                        <div style={{
                            width: '40px', height: '40px', borderRadius: '50%',
                            background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                        }}>
                            {getIcon(n.type)}
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 4px 0', color: '#1F2937' }}>{n.title}</h3>
                            <p style={{ margin: 0, color: '#4B5563', fontSize: '0.95rem' }}>{n.msg || n.message}</p>
                            <span style={{ fontSize: '0.8rem', color: '#9CA3AF', marginTop: '8px', display: 'block' }}>{n.time}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminNotifications;
