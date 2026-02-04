import React, { useState, useEffect, useRef } from 'react';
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
    IndianRupee,
    GraduationCap,
    Award,
    Clock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import './StudentDashboard.css';
import { searchData } from '../data/searchData';
import SearchResults from './common/SearchResults';

export default function StudentDashboard() {
    const [collapsed, setCollapsed] = useState(false);
    const [showReportModal, setShowReportModal] = useState(false);
    // Search State
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState({});
    const [showSearch, setShowSearch] = useState(false);
    const searchRef = useRef(null);

    // Get user name from AuthContext
    const { userData, logout } = useAuth();
    const { unreadCount } = useNotifications();
    const navigate = useNavigate();
    const location = useLocation();
    const userName = userData?.fullName || 'Student';

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    // Search Logic
    useEffect(() => {
        if (searchTerm.trim() === '') {
            setSearchResults({});
            setShowSearch(false);
            return;
        }

        const lowerTerm = searchTerm.toLowerCase();
        const results = {
            students: searchData.students.filter(s => s.name.toLowerCase().includes(lowerTerm)),
            faculty: searchData.faculty.filter(f => f.name.toLowerCase().includes(lowerTerm)),
            courses: searchData.courses.filter(c => c.name.toLowerCase().includes(lowerTerm)),
        };
        setSearchResults(results);
        setShowSearch(true);
    }, [searchTerm]);

    const handleSearchSelect = (item) => {
        setSearchTerm('');
        setShowSearch(false);
        // Navigate or action based on item type
        console.log(`Selected: ${item.name}`);
        // For now just close, as requested "Enhance functionality" primarily refers to finding them.
        // Could navigate to specific report or profile.
    };

    // Click outside to close
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowSearch(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="dashboard-container student-theme">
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
                    <NavLink to="/student-dashboard" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <LayoutDashboard size={20} />
                        {!collapsed && <span>Dashboard</span>}
                    </NavLink>
                    <NavLink to="/student-dashboard/attendance" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Users size={20} />
                        {!collapsed && <span>Attendance</span>}
                    </NavLink>
                    <NavLink to="/student-dashboard/records" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <BookOpen size={20} />
                        {!collapsed && <span>Academic Records</span>}
                    </NavLink>
                    <NavLink to="/student-dashboard/fees" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <IndianRupee size={20} />
                        {!collapsed && <span>Fee Details</span>}
                    </NavLink>
                    <NavLink to="/student-dashboard/requests" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <FileText size={20} />
                        {!collapsed && <span>Requests</span>}
                    </NavLink>
                    <NavLink to="/student-dashboard/certificates" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Award size={20} />
                        {!collapsed && <span>Certificates</span>}
                    </NavLink>
                    <NavLink to="/student-dashboard/timetable" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Clock size={20} />
                        {!collapsed && <span>Timetable</span>}
                    </NavLink>
                    <NavLink to="/student-dashboard/calendar" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Calendar size={20} />
                        {!collapsed && <span>Academic Calendar</span>}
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
                    <div className="search-bar" ref={searchRef} style={{ position: 'relative' }}>
                        <Search size={20} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search students, courses, or reports..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onFocus={() => searchTerm && setShowSearch(true)}
                        />
                        {showSearch && <SearchResults results={searchResults} onSelect={handleSearchSelect} />}
                    </div>
                    <div className="header-actions">
                        <button className="icon-btn" onClick={() => navigate('/student-dashboard/notifications')}>
                            <Bell size={24} />
                            {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
                        </button>
                        <div className="user-profile" onClick={() => navigate('/student-dashboard/profile')}>
                            <img src={`https://ui-avatars.com/api/?name=${userName}&background=0EA5E9&color=fff`} alt="Profile" />
                            <div className="user-info">
                                <span className="user-name">{userName}</span>
                                <span className="user-role">Student</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard Content Area */}
                <Outlet context={{ userName, setShowReportModal }} />

                {/* Report Generation Button (Floating or Integrated) */}
                {location.pathname === '/student-dashboard' && (
                    <div style={{ position: 'fixed', bottom: '30px', right: '30px' }}>
                        <button
                            className="action-btn slide-up"
                            style={{ padding: '12px 24px', boxShadow: '0 4px 14px rgba(14, 165, 233, 0.4)', display: 'flex', alignItems: 'center', gap: '8px' }}
                            onClick={() => setShowReportModal(true)}
                        >
                            <FileText size={20} /> Generate Report
                        </button>
                    </div>
                )}

                {/* Report Modal */}
                {showReportModal && (
                    <div id="report-modal" className="fade-in" style={{
                        display: 'flex', position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                        background: 'rgba(0,0,0,0.5)', zIndex: 100, alignItems: 'center', justifyContent: 'center'
                    }}>
                        <div className="scale-in" style={{ background: '#fff', padding: '30px', borderRadius: '16px', width: '400px', maxWidth: '90%' }}>
                            <h2>Generate Academic Report</h2>
                            <p style={{ color: '#6B7280', marginBottom: '20px' }}>Select the type of report you need.</p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                <button className="list-item" style={{ width: '100%', border: '1px solid #E5E7EB', padding: '15px' }}>
                                    <BookOpen size={20} color="#0EA5E9" />
                                    <div style={{ textAlign: 'left', flex: 1 }}>
                                        <h4 style={{ margin: 0 }}>Academic Transcript</h4>
                                        <p style={{ margin: 0, fontSize: '0.8rem', color: '#6B7280' }}>Grades & GPA Summary</p>
                                    </div>
                                </button>
                                <button className="list-item" style={{ width: '100%', border: '1px solid #E5E7EB', padding: '15px' }}>
                                    <Users size={20} color="#0EA5E9" />
                                    <div style={{ textAlign: 'left', flex: 1 }}>
                                        <h4 style={{ margin: 0 }}>Attendance Report</h4>
                                        <p style={{ margin: 0, fontSize: '0.8rem', color: '#6B7280' }}>Monthly Logs</p>
                                    </div>
                                </button>
                            </div>

                            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                                <button className="btn-primary" style={{ flex: 1 }} onClick={() => {
                                    alert('Report Generated! Downloading...');
                                    setShowReportModal(false);
                                }}>Download PDF</button>
                                <button className="collapse-btn" style={{ flex: 1, border: '1px solid #E5E7EB' }} onClick={() => setShowReportModal(false)}>Cancel</button>
                            </div>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
}
