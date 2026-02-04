import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const NotificationContext = createContext();

export function useNotifications() {
    return useContext(NotificationContext);
}

export function NotificationProvider({ children }) {
    const { userRole } = useAuth();

    // Initial mock data with roles
    // Categories: 'academic', 'request', 'system', 'workload'
    const initialNotifications = [
        // Student Notifications
        { id: 1, role: 'student', category: 'academic', type: 'error', title: 'Attendance Warning', message: 'Attendance below 75% in DBMS', time: '2 hours ago', unread: true },
        { id: 2, role: 'student', category: 'request', type: 'success', title: 'Request Approved', message: 'Bonafide request approved', time: '1 day ago', unread: true },
        { id: 3, role: 'student', category: 'academic', type: 'info', title: 'Exam Schedule', message: 'Semester exams start from 15 Feb', time: '2 days ago', unread: false },

        // Faculty Notifications
        { id: 4, role: 'faculty', category: 'workload', type: 'alert', title: 'Workload Alert', message: 'You have exceed 18 teaching hours this week.', time: '5 hours ago', unread: true },
        { id: 5, role: 'faculty', category: 'request', type: 'info', title: 'Student Request for Approval', message: 'Leave application from Rahul Verma pending approval.', time: '1 day ago', unread: true },
        { id: 6, role: 'faculty', category: 'academic', type: 'success', title: 'Grades Submitted', message: 'DBMS Mid-Term grades submitted successfully.', time: '3 days ago', unread: false },

        // Admin Notifications
        { id: 7, role: 'admin', category: 'system', type: 'error', title: 'System Alert', message: 'High server load detected at 2 PM.', time: '30 mins ago', unread: true },
        { id: 8, role: 'admin', category: 'request', type: 'info', title: 'New User Registration', message: '50 new student profiles created in batch.', time: '4 hours ago', unread: true },
        { id: 9, role: 'admin', category: 'system', type: 'alert', title: 'Backup Reminder', message: 'Weekly database backup due tomorrow.', time: '2 days ago', unread: false },

        // Common/Broadcast (Assigned to all roles for demo if needed, or duplicated)
        { id: 10, role: 'student', category: 'system', type: 'info', title: 'System Maintenance', message: 'CampusOS will be down on Sunday 2 AM - 4 AM.', time: '1 week ago', unread: false },
        { id: 11, role: 'faculty', category: 'system', type: 'info', title: 'System Maintenance', message: 'CampusOS will be down on Sunday 2 AM - 4 AM.', time: '1 week ago', unread: false },
        { id: 12, role: 'admin', category: 'system', type: 'info', title: 'System Maintenance', message: 'CampusOS will be down on Sunday 2 AM - 4 AM.', time: '1 week ago', unread: false },
    ];

    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);

    // Filter notifications based on role whenever role changes or notifications change
    useEffect(() => {
        if (!userRole) {
            setNotifications([]);
            setUnreadCount(0);
            return;
        }

        const filtered = initialNotifications.filter(n => n.role === userRole);
        setNotifications(filtered);
    }, [userRole]);

    // Update unread count (notifications only for now)
    useEffect(() => {
        const count = notifications.filter(n => n.unread).length;
        setUnreadCount(count);
    }, [notifications]);

    const markAsRead = (id) => {
        setNotifications(prev => prev.map(n =>
            n.id === id ? { ...n, unread: false } : n
        ));
    };

    const markAllAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    };

    const deleteNotification = (id) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    const clearAll = () => {
        setNotifications([]);
    };

    const broadcastMessage = (message) => {
        // Admin broadcast - creates a new system notification for ALL users
        const newNotif = {
            id: Date.now(),
            role: 'student', // Targeted role (could be loop for all)
            category: 'system',
            type: 'alert',
            title: '📢 Admin Broadcast',
            message: message,
            time: 'Just now',
            unread: true
        };
        // In a real app we would loop through users/roles. Here we just push to current view for demo.
        setNotifications(prev => [newNotif, ...prev]);
    };

    const value = {
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        clearAll,
        deleteNotification,
        broadcastMessage
    };
    return (
        <NotificationContext.Provider value={value}>
            {children}
        </NotificationContext.Provider>
    );
}
