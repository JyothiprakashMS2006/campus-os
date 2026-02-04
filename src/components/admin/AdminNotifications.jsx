import React from 'react';
import { Bell, Info, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import '../AdminDashboard.css';
import { useNotifications } from '../../context/NotificationContext';

const AdminNotifications = () => {
    // Only keeping broadcast-related context
    const { notifications, markAsRead, markAllAsRead, clearAll, broadcastMessage } = useNotifications();

    // Tabs: 'alerts' or 'broadcast' (removed 'messages')
    const [activeTab, setActiveTab] = React.useState('alerts');
    const [broadcastText, setBroadcastText] = React.useState('');
    const [broadcastStatus, setBroadcastStatus] = React.useState(null); // 'success'

    const getIcon = (type) => {
        switch (type) {
            case 'success': return <CheckCircle size={20} className="text-green-500" style={{ color: '#16A34A' }} />;
            case 'error': return <XCircle size={20} className="text-red-500" style={{ color: '#DC2626' }} />;
            case 'alert': return <AlertCircle size={20} className="text-orange-500" style={{ color: '#EA580C' }} />;
            default: return <Info size={20} className="text-blue-500" style={{ color: '#2563EB' }} />;
        }
    };

    const handleBroadcast = () => {
        if (!broadcastText.trim()) return;
        broadcastMessage(broadcastText);
        setBroadcastText('');
        setBroadcastStatus('success');
        setTimeout(() => setBroadcastStatus(null), 3000);
    };

    return (
        <div className="content-scroll fade-in" style={{ padding: '24px' }}>
            <div className="page-header" style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 700, color: '#111827' }}>Admin Communications</h1>
                    <p style={{ color: '#6B7280' }}>Manage system alerts and broadcasts.</p>
                </div>
                {activeTab === 'alerts' && (
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={markAllAsRead} className="btn-secondary" style={{ padding: '8px 12px', fontSize: '0.85rem', cursor: 'pointer', border: '1px solid #D1D5DB', borderRadius: '6px', background: '#fff' }}>Mark all read</button>
                        <button onClick={clearAll} className="btn-secondary" style={{ padding: '8px 12px', fontSize: '0.85rem', cursor: 'pointer', border: '1px solid #D1D5DB', borderRadius: '6px', background: '#fff' }}>Clear all</button>
                    </div>
                )}
            </div>

            {/* Tab Switcher */}
            <div style={{ display: 'flex', gap: '20px', marginBottom: '24px', borderBottom: '1px solid #E5E7EB' }}>
                {['alerts', 'broadcast'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        style={{
                            padding: '10px 20px',
                            background: 'none',
                            border: 'none',
                            borderBottom: activeTab === tab ? '2px solid #111827' : '2px solid transparent', // Dark for Admin
                            color: activeTab === tab ? '#111827' : '#6B7280',
                            fontWeight: activeTab === tab ? 600 : 400,
                            cursor: 'pointer',
                            textTransform: 'capitalize'
                        }}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {activeTab === 'alerts' && (
                <div className="list-items" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {notifications.length === 0 ? (
                        <div className="empty-state" style={{ textAlign: 'center', padding: '40px', color: '#6B7280' }}>
                            <Bell size={48} style={{ opacity: 0.2, marginBottom: '16px' }} />
                            <p>No new notifications</p>
                        </div>
                    ) : (
                        notifications.map((n) => (
                            <div
                                key={n.id}
                                className="notification-card slide-up"
                                style={{
                                    display: 'flex', gap: '16px', padding: '16px',
                                    background: n.unread ? '#FFF7ED' : '#fff', borderRadius: '12px',
                                    border: '1px solid #E5E7EB',
                                    borderLeft: n.unread ? '4px solid #EA580C' : '1px solid #E5E7EB',
                                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                                    cursor: 'pointer'
                                }}
                                onClick={() => markAsRead(n.id)}
                            >
                                <div style={{
                                    width: '40px', height: '40px', borderRadius: '50%',
                                    background: n.type === 'alert' ? '#FEE2E2' : '#F3F4F6',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                                }}>
                                    {getIcon(n.type)}
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1rem', fontWeight: n.unread ? 700 : 600, margin: '0 0 4px 0', color: '#1F2937' }}>{n.title}</h3>
                                    <p style={{ margin: 0, color: '#4B5563', fontSize: '0.95rem' }}>{n.message}</p>
                                    <span style={{ fontSize: '0.8rem', color: '#9CA3AF', marginTop: '8px', display: 'block' }}>{n.time}</span>
                                </div>
                                {n.unread && <div style={{ marginLeft: 'auto', width: '8px', height: '8px', borderRadius: '50%', background: '#EA580C' }}></div>}
                            </div>
                        ))
                    )}
                </div>
            )}

            {activeTab === 'broadcast' && (
                <div className="broadcast-container slide-up" style={{ maxWidth: '600px', margin: '0 auto', padding: '40px 0' }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '16px', color: '#111827' }}>📢 Send Broadcast Announcement</h2>
                    <p style={{ marginBottom: '24px', color: '#6B7280' }}>This message will be sent to ALL users (Students, Faculty, Admin). Use for urgent alerts or system-wide announcements.</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <textarea
                            value={broadcastText}
                            onChange={(e) => setBroadcastText(e.target.value)}
                            placeholder="Type your announcement here..."
                            rows={6}
                            style={{
                                width: '100%',
                                padding: '16px',
                                borderRadius: '12px',
                                border: '1px solid #D1D5DB',
                                fontSize: '1rem',
                                resize: 'vertical',
                                outline: 'none',
                                fontFamily: 'inherit'
                            }}
                        />
                        <button
                            onClick={handleBroadcast}
                            disabled={!broadcastText.trim()}
                            className="btn-primary"
                            style={{
                                alignSelf: 'flex-end',
                                padding: '12px 32px',
                                borderRadius: '8px',
                                background: '#111827',
                                color: '#fff',
                                border: 'none',
                                cursor: 'pointer',
                                opacity: !broadcastText.trim() ? 0.5 : 1
                            }}
                        >
                            Send Broadcast
                        </button>
                    </div>

                    {broadcastStatus === 'success' && (
                        <div className="fade-in" style={{ marginTop: '24px', padding: '16px', background: '#DCFCE7', color: '#166534', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <CheckCircle size={20} />
                            <span>Broadcast sent successfully! All users have been notified.</span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AdminNotifications;
