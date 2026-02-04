import React, { useState } from 'react';
import { useLocation, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    BookOpen,
    Calendar,
    FileText,
    Bell,
    Search,
    ChevronLeft,
    ChevronRight,
    LogOut,
    Shield,
    PieChart,
    Settings,
    UserCheck,
    ClipboardList
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './AdminDashboard.css';

export default function AdminDashboard() {
    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();
    const { userData, logout } = useAuth();

    // Derived state or fallback
    const userName = userData?.fullName || 'Admin User';

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    return (
        <div className="dashboard-container admin-theme">
            {/* Sidebar */}
            <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
                <div className="sidebar-header">
                    <div className="logo-container">
                        <Shield size={32} color="#B11226" fill="#B11226" fillOpacity={0.1} />
                        {!collapsed && <span className="logo-text">CampusOS</span>}
                    </div>
                    <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
                        {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                    </button>
                </div>

                <nav className="sidebar-nav">
                    <NavLink to="/admin-dashboard" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <LayoutDashboard size={20} />
                        {!collapsed && <span>Dashboard</span>}
                    </NavLink>
                    <NavLink to="/admin-dashboard/users" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Users size={20} />
                        {!collapsed && <span>User Management</span>}
                    </NavLink>
                    <NavLink to="/admin-dashboard/academic" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <BookOpen size={20} />
                        {!collapsed && <span>Academic Management</span>}
                    </NavLink>
                    <NavLink to="/admin-dashboard/attendance" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <UserCheck size={20} />
                        {!collapsed && <span>Attendance Overview</span>}
                    </NavLink>
                    <NavLink to="/admin-dashboard/requests" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <ClipboardList size={20} />
                        {!collapsed && <span>Requests & Approvals</span>}
                    </NavLink>
                    <NavLink to="/admin-dashboard/reports" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <PieChart size={20} />
                        {!collapsed && <span>Reports & Analytics</span>}
                    </NavLink>
                    <NavLink to="/admin-dashboard/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Settings size={20} />
                        {!collapsed && <span>System Settings</span>}
                    </NavLink>
                </nav>

                <div className="sidebar-footer">
                    <button onClick={handleLogout} className="nav-item logout" style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', justifyContent: collapsed ? 'center' : 'flex-start' }}>
                        <LogOut size={20} />
                        {!collapsed && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                {/* Header */}
                <header className="top-header">
                    <div className="search-bar">
                        <Search size={20} className="search-icon" />
                        <input type="text" placeholder="Search students, faculty, or departments..." />
                    </div>
                    <div className="header-actions">
                        <button className="icon-btn" onClick={() => navigate('/admin-dashboard/notifications')}>
                            <Bell size={24} />
                            <span className="badge">3</span>
                        </button>
                        <div className="user-profile" onClick={() => navigate('/admin-dashboard/profile')}>
                            <div className="user-avatar">
                                AD
                            </div>
                            <div className="user-info">
                                <span className="user-name">{userName}</span>
                                <span className="user-role">Administrator</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard Content Area */}
                <Outlet />

            </main>
        </div>
    );
}
