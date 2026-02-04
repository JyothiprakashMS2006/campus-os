import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { GraduationCap, Users, ShieldCheck } from 'lucide-react';
import './LandingPage.css';

export default function LandingPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const [loaded, setLoaded] = useState(false);

    // Get user from previous page or default to 'Student'
    const user = location.state?.user || 'Student';

    useEffect(() => {
        // Trigger animation after mount
        setLoaded(true);
    }, []);

    const handleRoleSelect = (role) => {
        console.log(`Selected role: ${role}`);
        if (role === 'Student') {
            navigate('/student-dashboard', { state: { user } });
        } else if (role === 'Faculty') {
            navigate('/faculty-dashboard', { state: { user } });
        } else {
            alert(`Redirecting to ${role} Dashboard (Coming Soon)...`);
        }
    };

    return (
        <div className="landing-page">
            <div className="landing-container">
                {/* Left Side: Info */}
                <div className={`landing-info ${loaded ? 'fade-in' : ''}`}>
                    <h1 className="app-title">CampusOS</h1>
                    <p className="app-description">
                        A centralized smart campus management system that unifies academic and administrative processes for students, faculty, and management.
                    </p>
                </div>

                {/* Right Side: Role Selection */}
                <div className="role-selection">
                    <div className="role-cards">
                        <div
                            className={`role-card ${loaded ? 'pop-up delay-1' : ''}`}
                            onClick={() => handleRoleSelect('Student')}
                        >
                            <div className="icon-wrapper student-icon">
                                <GraduationCap size={40} />
                            </div>
                            <h3>Student</h3>
                            <p>Access course materials, grades, and schedule.</p>
                        </div>

                        <div
                            className={`role-card ${loaded ? 'pop-up delay-2' : ''}`}
                            onClick={() => handleRoleSelect('Faculty')}
                        >
                            <div className="icon-wrapper faculty-icon">
                                <Users size={40} />
                            </div>
                            <h3>Faculty</h3>
                            <p>Manage classes, attendance, and grading.</p>
                        </div>

                        <div
                            className={`role-card ${loaded ? 'pop-up delay-3' : ''}`}
                            onClick={() => handleRoleSelect('Admin')}
                        >
                            <div className="icon-wrapper admin-icon">
                                <ShieldCheck size={40} />
                            </div>
                            <h3>Admin</h3>
                            <p>System configuration and user management.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
