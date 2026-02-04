import React, { useState } from 'react';
import { Bell, CheckCircle, XCircle, AlertCircle, Info, Trash2, Check } from 'lucide-react';
import '../StudentDashboard.css';

const Notifications = () => {
    // Robust Example Data
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'success', title: 'Leave Application Approved', message: 'Your leave request for Oct 05 has been approved by the HOD.', time: '2 hours ago', unread: true },
        { id: 2, type: 'info', title: 'New Course Material', message: 'Prof. Smith uploaded new slides for "Database Management Systems".', time: '5 hours ago', unread: true },
        { id: 3, type: 'alert', title: 'Library Book Overdue', message: 'The book "Introduction to Algorithms" is overdue. Please return it to avoid fines.', time: '1 day ago', unread: false },
        { id: 4, type: 'error', title: 'Out Pass Request Rejected', message: 'Your hostel out pass request was rejected. Reason: Insufficient parental consent.', time: '2 days ago', unread: false },
        { id: 5, type: 'info', title: 'Campus Wi-Fi Maintenance', message: 'Wi-Fi services will be down for maintenance this Sunday from 2 AM to 6 AM.', time: '3 days ago', unread: false },
        { id: 6, type: 'success', title: 'Assignment Graded', message: 'Your "Web Development - Project 1" has been graded. You scored 18/20.', time: '4 days ago', unread: false },
    ]);

    const getIcon = (type) => {
        switch (type) {
            case 'success': return <CheckCircle size={20} className="text-green-500" />;
            case 'error': return <XCircle size={20} className="text-red-500" />;
            case 'alert': return <AlertCircle size={20} className="text-orange-500" />;
            default: return <Info size={20} className="text-blue-500" />;
        }
    };

    const markAsRead = (id) => {
        setNotifications(notifications.map(n =>
            n.id === id ? { ...n, unread: false } : n
        ));
    };

    const deleteNotification = (id) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, unread: false })));
    };

    const clearAll = () => {
        if (window.confirm('Are you sure you want to clear all notifications?')) {
            setNotifications([]);
        }
    };

    return (
        <div className="content-scroll fade-in" style={{ paddingBottom: '40px' }}>
            <div className="page-header flex-between">
                <div>
                    <h1>Notifications</h1>
                    <p>Stay updated with important alerts and announcements.</p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={markAllAsRead} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', background: '#F3F4F6', border: '1px solid #E5E7EB' }}>
                        <Check size={16} /> Mark all read
                    </button>
                    <button onClick={clearAll} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', background: '#FEE2E2', border: '1px solid #FECACA', color: '#DC2626' }}>
                        <Trash2 size={16} /> Clear all
                    </button>
                </div>
            </div>

            {notifications.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: '#9CA3AF' }}>
                    <Bell size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
                    <h3>No new notifications</h3>
                    <p>You're all caught up!</p>
                </div>
            ) : (
                <div className="notifications-list mt-6" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {notifications.map((notif, index) => (
                        <div
                            key={notif.id}
                            className={`notification-item slide-in-left ${notif.unread ? 'unread' : ''}`}
                            style={{
                                animationDelay: `${index * 50}ms`,
                                display: 'flex',
                                alignItems: 'start',
                                gap: '16px',
                                padding: '16px',
                                background: notif.unread ? '#F0F9FF' : '#fff',
                                border: '1px solid',
                                borderColor: notif.unread ? '#0EA5E9' : '#E5E7EB',
                                borderRadius: '12px',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                                transition: 'all 0.2s ease'
                            }}
                            onClick={() => markAsRead(notif.id)}
                        >
                            <div className={`notif-icon-box ${notif.type}`} style={{
                                padding: '10px',
                                borderRadius: '50%',
                                background: notif.type === 'success' ? '#DCFCE7' : notif.type === 'error' ? '#FEE2E2' : notif.type === 'alert' ? '#FEF3C7' : '#DBEAFE',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                {getIcon(notif.type)}
                            </div>
                            <div className="notif-content" style={{ flex: 1 }}>
                                <div className="notif-header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                    <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#1F2937' }}>{notif.title}</h3>
                                    <span className="time" style={{ fontSize: '0.8rem', color: '#6B7280' }}>{notif.time}</span>
                                </div>
                                <p style={{ margin: 0, fontSize: '0.9rem', color: '#4B5563', lineHeight: '1.4' }}>{notif.message}</p>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
                                {notif.unread && <span className="unread-dot" style={{ width: '8px', height: '8px', background: '#0EA5E9', borderRadius: '50%' }}></span>}
                                <button
                                    onClick={(e) => { e.stopPropagation(); deleteNotification(notif.id); }}
                                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', padding: '4px' }}
                                    className="hover:text-red-500"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Notifications;
