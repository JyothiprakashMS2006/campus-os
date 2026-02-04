import React, { useState, useEffect } from 'react';
import {
    User, Mail, Phone, MapPin, CheckCircle, Award,
    BookOpen, GraduationCap, Edit3, Save, X
} from 'lucide-react';
import '../StudentDashboard.css';

const Profile = () => {
    // Robust Example Data (Balu Mahi)
    const initialData = {
        name: "Balu Mahi",
        rollNo: "CSE23A041",
        dept: "Computer Science & Engineering",
        year: "3rd Year",
        section: "A",
        email: "balu.mahi@campusos.edu",
        mobile: "+91 98765 43210",
        dob: "2004-08-12",
        gender: "Male",
        institution: "CampusOS Institute of Technology",
        cgpa: 8.7,
        attendance: 85,
        credits: 92,
        address: "123, Student Hostel Block B, CampusOS",
        skills: ["React", "Python", "Data Structures", "UI/UX"]
    };

    const [studentData, setStudentData] = useState(initialData);
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState(initialData);
    const [animWidth, setAnimWidth] = useState(0);

    useEffect(() => {
        // Animation for attendance bar
        setTimeout(() => setAnimWidth(studentData.attendance), 500);
    }, [studentData.attendance]);

    const handleEditClick = () => {
        setEditForm(studentData);
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
        setEditForm(studentData);
    };

    const handleSave = () => {
        setStudentData(editForm);
        setIsEditing(false);
        alert("Profile updated successfully!");
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditForm(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="content-scroll fade-in" style={{ paddingBottom: '40px' }}>
            {/* Header */}
            <div className="page-header flex-between">
                <div>
                    <h1>Student Profile</h1>
                    <p>Manage your personal information and academic identity.</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    {!isEditing ? (
                        <button onClick={handleEditClick} className="btn-secondary" style={{
                            display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px',
                            background: '#fff', border: '1px solid #E5E7EB', borderRadius: '8px', cursor: 'pointer',
                            fontWeight: 600, color: '#374151'
                        }}>
                            <Edit3 size={16} /> Edit Profile
                        </button>
                    ) : (
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button onClick={handleSave} className="btn-primary" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                                <Save size={16} /> Save Changes
                            </button>
                            <button onClick={handleCancel} className="btn-secondary" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '8px', background: '#F3F4F6', border: '1px solid #E5E7EB', borderRadius: '8px', cursor: 'pointer' }}>
                                <X size={16} /> Cancel
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <div className="profile-layout-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginTop: '20px' }}>

                {/* Left Column: Personal Details */}
                <div className="section-card slide-up" style={{ padding: '24px', background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                        <div style={{ width: '80px', height: '80px', background: '#0EA5E9', borderRadius: '50%', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 700 }}>
                            {studentData.name.charAt(0)}
                        </div>
                        <div>
                            <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: '#111827' }}>{studentData.name}</h2>
                            <p style={{ margin: '4px 0 0', color: '#6B7280', fontSize: '0.95rem' }}>Student ID: <span style={{ fontFamily: 'monospace', background: '#F1F5F9', padding: '2px 6px', borderRadius: '4px' }}>{studentData.rollNo}</span></p>
                        </div>
                    </div>

                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <User size={20} className="text-blue-500" /> Basic Information
                    </h3>

                    <div className="info-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                        <div className="info-item">
                            <label style={{ display: 'block', fontSize: '0.85rem', color: '#6B7280', marginBottom: '4px' }}>Department</label>
                            {isEditing ? <input name="dept" value={editForm.dept} onChange={handleChange} className="edit-input" /> : <div style={{ fontWeight: 500 }}>{studentData.dept}</div>}
                        </div>
                        <div className="info-item">
                            <label style={{ display: 'block', fontSize: '0.85rem', color: '#6B7280', marginBottom: '4px' }}>Year & Section</label>
                            {isEditing ? (
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <input name="year" value={editForm.year} onChange={handleChange} className="edit-input" style={{ width: '60%' }} />
                                    <input name="section" value={editForm.section} onChange={handleChange} className="edit-input" style={{ width: '40%' }} />
                                </div>
                            ) : <div style={{ fontWeight: 500 }}>{studentData.year} - {studentData.section}</div>}
                        </div>
                        <div className="info-item">
                            <label style={{ display: 'block', fontSize: '0.85rem', color: '#6B7280', marginBottom: '4px' }}>Email</label>
                            {isEditing ? <input name="email" value={editForm.email} onChange={handleChange} className="edit-input" /> : <div style={{ fontWeight: 500 }}>{studentData.email}</div>}
                        </div>
                        <div className="info-item">
                            <label style={{ display: 'block', fontSize: '0.85rem', color: '#6B7280', marginBottom: '4px' }}>Mobile</label>
                            {isEditing ? <input name="mobile" value={editForm.mobile} onChange={handleChange} className="edit-input" /> : <div style={{ fontWeight: 500 }}>{studentData.mobile}</div>}
                        </div>
                        <div className="info-item">
                            <label style={{ display: 'block', fontSize: '0.85rem', color: '#6B7280', marginBottom: '4px' }}>Date of Birth</label>
                            {isEditing ? <input type="date" name="dob" value={editForm.dob} onChange={handleChange} className="edit-input" /> : <div style={{ fontWeight: 500 }}>{studentData.dob}</div>}
                        </div>
                        <div className="info-item">
                            <label style={{ display: 'block', fontSize: '0.85rem', color: '#6B7280', marginBottom: '4px' }}>Address</label>
                            {isEditing ? <input name="address" value={editForm.address} onChange={handleChange} className="edit-input" /> : <div style={{ fontWeight: 500 }}>{studentData.address}</div>}
                        </div>
                    </div>
                </div>

                {/* Right Column: Academic & Stats */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    {/* Attendance Card */}
                    <div className="section-card slide-up" style={{ padding: '20px', background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB', animationDelay: '0.1s' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                            <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <CheckCircle size={18} className="text-green-500" /> Attendance
                            </h3>
                            <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0EA5E9' }}>{studentData.attendance}%</span>
                        </div>
                        <div style={{ height: '8px', width: '100%', background: '#F0F9FF', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${animWidth}%`, background: '#0EA5E9', transition: 'width 1s ease-out', borderRadius: '4px' }}></div>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: '#6B7280', marginTop: '8px' }}>You have good attendance. Keep it up!</p>
                    </div>

                    {/* Academic Stats */}
                    <div className="section-card slide-up" style={{ padding: '20px', background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB', animationDelay: '0.2s' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <BookOpen size={18} className="text-indigo-500" /> Academic Stats
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div style={{ background: '#F8FAFC', padding: '12px', borderRadius: '8px', textAlign: 'center' }}>
                                <div style={{ fontSize: '0.8rem', color: '#64748B' }}>CGPA</div>
                                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1E293B' }}>{studentData.cgpa}</div>
                            </div>
                            <div style={{ background: '#F8FAFC', padding: '12px', borderRadius: '8px', textAlign: 'center' }}>
                                <div style={{ fontSize: '0.8rem', color: '#64748B' }}>Credits</div>
                                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1E293B' }}>{studentData.credits}</div>
                            </div>
                        </div>
                    </div>

                    {/* Certificates Preview */}
                    <div className="section-card slide-up" style={{ padding: '20px', background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB', animationDelay: '0.3s' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                            <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Award size={18} className="text-yellow-500" /> Certificates
                            </h3>
                            <span style={{ fontSize: '0.8rem', color: '#0EA5E9', cursor: 'pointer' }}>View All</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {['Hackathon Winner 2025', 'Web Dev Bootcamp'].map((cert, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#4B5563', padding: '8px', background: '#F9FAFB', borderRadius: '6px' }}>
                                    <Award size={14} color="#F59E0B" /> {cert}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            <style>{`
                .edit-input {
                    width: 100%;
                    padding: 8px 12px;
                    border: 1px solid #E5E7EB;
                    border-radius: 6px;
                    font-size: 0.95rem;
                    outline: none;
                    transition: border-color 0.2s;
                }
                .edit-input:focus {
                    border-color: #0EA5E9;
                }
                @media (max-width: 900px) {
                    .profile-layout-grid {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default Profile;
