import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, Award, BadgeCheck, Edit3 } from 'lucide-react';
import '../FacultyDashboard.css';
import { getUser, saveUser } from '../../services/adminService';

const FacultyProfile = () => {
    // Initial Seed Data
    const initialData = {
        name: "Dr. Suresh Kumar",
        role: "Associate Professor • Computer Science",
        id: "FAC-CSE-102",
        exp: "10+ Years Exp.",
        email: "suresh.k@campusos.edu",
        mobile: "+91 98765 11223",
        userRole: "faculty"
    };

    const [facultyData, setFacultyData] = useState(initialData);
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState(initialData);

    useEffect(() => {
        const loadProfile = async () => {
            try {
                const data = await getUser('faculty_demo');
                if (data) {
                    setFacultyData(data);
                    setEditForm(data);
                } else {
                    await saveUser('faculty_demo', initialData);
                    setFacultyData(initialData);
                }
            } catch (e) {
                console.error("Profile load failed", e);
            }
        };
        loadProfile();
    }, []);

    const handleEditClick = () => {
        setEditForm(facultyData);
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
    };

    const handleSave = async () => {
        try {
            await saveUser('faculty_demo', editForm);
            setFacultyData(editForm);
            setIsEditing(false);
        } catch (e) {
            alert("Failed to save profile");
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditForm(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="content-scroll fade-in">
            <div className="page-header flex-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1>Faculty Profile</h1>
                </div>
                {!isEditing ? (
                    <button onClick={handleEditClick} className="icon-btn-small" style={{ border: '1px solid #E5E7EB', padding: '8px 16px', borderRadius: '8px', display: 'flex', gap: '8px', background: '#fff', cursor: 'pointer', alignItems: 'center' }}>
                        <Edit3 size={16} /> Edit Profile
                    </button>
                ) : (
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={handleSave} style={{ background: '#EA580C', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>Save</button>
                        <button onClick={handleCancel} style={{ background: '#fff', border: '1px solid #E5E7EB', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>Cancel</button>
                    </div>
                )}
            </div>

            <div className="profile-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 2fr) 1fr', gap: '2rem' }}>
                <div className="section-card slide-up">
                    <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', borderBottom: '1px solid #E5E7EB', paddingBottom: '24px', marginBottom: '24px' }}>
                        <img src="https://ui-avatars.com/api/?name=Suresh+Kumar&background=EA580C&color=fff&size=128" style={{ borderRadius: '12px', width: '100px', height: '100px' }} alt="Profile" />
                        <div style={{ flex: 1 }}>
                            {isEditing ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <input name="name" value={editForm.name} onChange={handleChange} className="edit-input" style={{ fontSize: '1.5rem', fontWeight: 600 }} />
                                    <input name="role" value={editForm.role} onChange={handleChange} className="edit-input" />
                                </div>
                            ) : (
                                <>
                                    <h2 style={{ fontSize: '1.75rem', marginBottom: '4px', color: '#111827' }}>{facultyData.name}</h2>
                                    <p style={{ margin: 0, color: '#EA580C', fontWeight: 600 }}>{facultyData.role}</p>
                                </>
                            )}

                            <div style={{ display: 'flex', gap: '16px', marginTop: '12px', color: '#6B7280', fontSize: '0.9rem' }}>
                                <span className="flex items-center gap-1"><BadgeCheck size={16} /> {facultyData.id}</span>
                                <span className="flex items-center gap-1"><Award size={16} /> {facultyData.exp}</span>
                            </div>
                        </div>
                    </div>

                    <div className="profile-details-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div>
                            <h4 style={{ color: '#9CA3AF', fontSize: '0.85rem', marginBottom: '4px', textTransform: 'uppercase' }}>Contact</h4>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                                <Mail size={16} color="#6B7280" />
                                {isEditing ? <input name="email" value={editForm.email} onChange={handleChange} className="edit-input" /> : <span>{facultyData.email}</span>}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Phone size={16} color="#6B7280" />
                                {isEditing ? <input name="mobile" value={editForm.mobile} onChange={handleChange} className="edit-input" /> : <span>{facultyData.mobile}</span>}
                            </div>
                        </div>
                        <div>
                            <h4 style={{ color: '#9CA3AF', fontSize: '0.85rem', marginBottom: '4px', textTransform: 'uppercase' }}>Classes Assigned</h4>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                <li style={{ marginBottom: '4px' }}>• CSE 3rd Year (Sec A & B)</li>
                                <li>• CSE 2nd Year (Data Structures)</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="section-card slide-up-delay">
                    <h3 style={{ marginBottom: '16px' }}>Academic Insights</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div className="stat-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#FFF7ED', borderRadius: '8px' }}>
                            <span style={{ color: '#4B5563' }}>Avg Class Attendance</span>
                            <span style={{ fontWeight: 700, color: '#EA580C' }}>88%</span>
                        </div>
                        <div className="stat-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#FFF7ED', borderRadius: '8px' }}>
                            <span style={{ color: '#4B5563' }}>Student Feedback</span>
                            <span style={{ fontWeight: 700, color: '#EA580C' }}>4.8/5.0</span>
                        </div>
                        <div className="stat-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#FFF7ED', borderRadius: '8px' }}>
                            <span style={{ color: '#4B5563' }}>Publications</span>
                            <span style={{ fontWeight: 700, color: '#EA580C' }}>12</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FacultyProfile;
