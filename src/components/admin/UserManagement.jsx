import React, { useState, useEffect } from 'react';
import { Search, Plus, Filter, MoreVertical, Edit2, Trash2, Power } from 'lucide-react';

import { getAllUsers, toggleUserStatus } from '../../services/adminService';

const UserManagement = () => {
    const [activeTab, setActiveTab] = useState('students');
    const [usersList, setUsersList] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const data = await getAllUsers();
                setUsersList(data);
            } catch (error) {
                console.error("Failed to fetch users", error);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    // Filter users based on active tab
    // Note: Database roles are lowercase 'student', 'faculty', 'admin'
    // Tabs are 'students', 'faculty', 'admins'
    const currentUsers = usersList.filter(user => {
        const role = user.role?.toLowerCase() || '';
        if (activeTab === 'students') return role === 'student';
        if (activeTab === 'faculty') return role === 'faculty';
        if (activeTab === 'admins') return role === 'admin';
        return false;
    });

    const handleToggleStatus = async (userId, currentStatus) => {
        try {
            const newStatus = await toggleUserStatus(userId, currentStatus);
            setUsersList(prev => prev.map(u => u.id === userId ? { ...u, status: newStatus } : u));
        } catch (error) {
            console.error("Failed to update status", error);
        }
    };

    return (
        <div className="content-scroll fade-in">
            <div className="page-header flex-between">
                <div>
                    <h1>User Management</h1>
                    <p>Manage student, faculty, and admin accounts.</p>
                </div>
                <button className="btn-primary">
                    <Plus size={18} /> Add New User
                </button>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid #E5E7EB', marginBottom: '24px' }}>
                {['students', 'faculty', 'admins'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        style={{
                            padding: '12px 24px',
                            background: 'none',
                            border: 'none',
                            borderBottom: activeTab === tab ? '3px solid #B11226' : '3px solid transparent',
                            color: activeTab === tab ? '#B11226' : '#6B7280',
                            fontWeight: activeTab === tab ? 600 : 500,
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            textTransform: 'capitalize',
                            fontSize: '1rem'
                        }}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Filters & Search */}
            <div className="card" style={{ padding: '16px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <div className="search-bar" style={{ width: '300px' }}>
                        <Search size={18} className="search-icon" />
                        <input type="text" placeholder={`Search ${activeTab}...`} />
                    </div>
                    <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Filter size={18} /> Filter
                    </button>
                </div>
                <div style={{ color: '#6B7280', fontSize: '0.9rem' }}>
                    Showing <strong>{currentUsers.length}</strong> results
                </div>
            </div>

            {/* Table */}
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' }}>
                        <tr>
                            <th style={{ padding: '16px', fontSize: '0.85rem', color: '#6B7280', textTransform: 'uppercase' }}>Name</th>
                            <th style={{ padding: '16px', fontSize: '0.85rem', color: '#6B7280', textTransform: 'uppercase' }}>ID</th>
                            <th style={{ padding: '16px', fontSize: '0.85rem', color: '#6B7280', textTransform: 'uppercase' }}>Department</th>
                            <th style={{ padding: '16px', fontSize: '0.85rem', color: '#6B7280', textTransform: 'uppercase' }}>Role</th>
                            <th style={{ padding: '16px', fontSize: '0.85rem', color: '#6B7280', textTransform: 'uppercase' }}>Status</th>
                            <th style={{ padding: '16px', fontSize: '0.85rem', color: '#6B7280', textTransform: 'uppercase', textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentUsers.map(user => (
                            <tr key={user.id} style={{ borderBottom: '1px solid #E5E7EB', transition: 'background 0.1s' }}>
                                <td style={{ padding: '16px', fontWeight: 600, color: '#111827', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', color: '#4B5563' }}>
                                        {(user.fullName || user.name || '?').charAt(0)}
                                    </div>
                                    {user.fullName || user.name || 'No Name'}
                                </td>
                                <td style={{ padding: '16px', color: '#4B5563' }}>{user.uid?.substring(0, 8) || user.id}</td>
                                <td style={{ padding: '16px', color: '#4B5563' }}>{user.dept || 'N/A'}</td>
                                <td style={{ padding: '16px', color: '#4B5563' }}>{user.role}</td>
                                <td style={{ padding: '16px' }}>
                                    <span style={{
                                        padding: '4px 10px', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 600,
                                        background: user.status === 'Active' ? '#DCFCE7' : '#FEE2E2',
                                        color: user.status === 'Active' ? '#16A34A' : '#EF4444'
                                    }}>
                                        {user.status}
                                    </span>
                                </td>
                                <td style={{ padding: '16px', textAlign: 'right' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
                                        <button style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#6B7280', padding: '4px' }}><Edit2 size={16} /></button>
                                        <button
                                            onClick={() => handleToggleStatus(user.id, user.status)}
                                            style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#EF4444', padding: '4px' }}
                                            title={user.status === 'Active' ? 'Deactivate' : 'Activate'}
                                        >
                                            <Power size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserManagement;
