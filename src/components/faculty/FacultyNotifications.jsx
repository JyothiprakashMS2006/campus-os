import React from 'react';
import { Bell, Info, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import '../FacultyDashboard.css';
import { useNotifications } from '../../context/NotificationContext';

const FacultyNotifications = () => {
    const { notifications, markAsRead, markAllAsRead, clearAll } = useNotifications();

    const getIcon = (type) => {
        switch (type) {
            case 'success': return <CheckCircle size={20} className="text-green-500" style={{ color: '#16A34A' }} />;
            case 'error': return <XCircle size={20} className="text-red-500" style={{ color: '#DC2626' }} />;
            case 'alert': return <AlertCircle size={20} className="text-orange-500" style={{ color: '#EA580C' }} />;
            default: return <Info size={20} className="text-blue-500" style={{ color: '#2563EB' }} />;
        }
    };

    return (
        <div className="content-scroll fade-in">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1>Notifications</h1>
                    <p>Manage alerts and updates.</p>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={markAllAsRead} className="btn-secondary" style={{ padding: '8px 12px', fontSize: '0.85rem' }}>Mark all read</button>
                    <button onClick={clearAll} className="btn-secondary" style={{ padding: '8px 12px', fontSize: '0.85rem' }}>Clear all</button>
                </div>
            </div>

            <div className="list-items" style={{ marginTop: '24px' }}>
                {notifications.length === 0 ? (
                    <div className="empty-state" style={{ textAlign: 'center', padding: '40px', color: '#6B7280' }}>
                        <Bell size={48} style={{ opacity: 0.2, marginBottom: '16px' }} />
                        <p>No new notifications</p>
                    </div>
                ) : (
                    notifications.map((n) => (
                        <div
                            key={n.id}
                            className="section-card slide-up"
                            style={{
                                padding: '20px',
                                marginBottom: '16px',
                                borderLeft: n.unread ? '4px solid #EA580C' : 'none',
                                background: n.unread ? '#FFF7ED' : '#fff',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                            }}
                            onClick={() => markAsRead(n.id)}
                        >
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                <div style={{
                                    minWidth: '40px', height: '40px', borderRadius: '50%',
                                    background: n.type === 'alert' ? '#FEE2E2' : n.type === 'success' ? '#DCFCE7' : '#DBEAFE',
                                    color: n.type === 'alert' ? '#DC2626' : n.type === 'success' ? '#16A34A' : '#2563EB',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}>
                                    {getIcon(n.type)}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                        <h3 style={{ fontSize: '1rem', margin: 0, fontWeight: n.unread ? 700 : 500 }}>{n.title}</h3>
                                        <span style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>{n.time}</span>
                                    </div>
                                    <p style={{ margin: 0, color: '#4B5563', fontSize: '0.9rem' }}>{n.message}</p>
                                </div>
                                {n.unread && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#EA580C' }}></div>}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default FacultyNotifications;
