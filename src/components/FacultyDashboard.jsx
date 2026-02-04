import React, { useState } from 'react';
import { useLocation, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    BookOpen,
    FileText,
    Bell,
    Search,
    ChevronLeft,
    ChevronRight,
    LogOut,
    GraduationCap,
    TrendingUp
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './FacultyDashboard.css';

export default function FacultyDashboard() {
    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();
    const { userData, logout } = useAuth();

    // Get user name from AuthContext
    const userName = userData?.fullName || 'Professor';

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    return (
        <div className="dashboard-container faculty-theme">
            {/* Sidebar */}
            <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
                <div className="sidebar-header">
                    <div className="logo-container">
                        <GraduationCap size={32} color="#fff" />
                        {!collapsed && <span className="logo-text">CampusOS</span>}
                    </div>
                    <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
                        {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                    </button>
                </div>

                <nav className="sidebar-nav">
                    <NavLink to="/faculty-dashboard" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <LayoutDashboard size={20} />
                        {!collapsed && <span>Dashboard</span>}
                    </NavLink>
                    <NavLink to="/faculty-dashboard/classes" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <BookOpen size={20} />
                        {!collapsed && <span>Class Management</span>}
                    </NavLink>
                    <NavLink to="/faculty-dashboard/attendance" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Users size={20} />
                        {!collapsed && <span>Attendance</span>}
                    </NavLink>
                    <NavLink to="/faculty-dashboard/requests" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <FileText size={20} />
                        {!collapsed && <span>Student Requests</span>}
                    </NavLink>
                    <NavLink to="/faculty-dashboard/performance" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <TrendingUp size={20} />
                        {!collapsed && <span>Performance</span>}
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
                        <input type="text" placeholder="Search classes, students, or records..." />
                    </div>
                    <div className="header-actions">
                        <button className="icon-btn" onClick={() => navigate('/faculty-dashboard/notifications')}>
                            <Bell size={24} />
                            <span className="badge">5</span>
                        </button>
                        <div className="user-profile" onClick={() => navigate('/faculty-dashboard/profile')}>
                            <img src={`https://ui-avatars.com/api/?name=${userName}&background=EA580C&color=fff`} alt="Profile" />
                            <div className="user-info">
                                <span className="user-name">{userName}</span>
                                <span className="user-role">Faculty</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard Content Area */}
                <Outlet context={{ userName }} />

            </main>
        </div>
    );
}
