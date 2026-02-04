import React, { useState } from 'react';
import { User, Mail, Phone, Edit3 } from 'lucide-react';
import '../FacultyDashboard.css'; // Reusing similar styles

const AdminProfile = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [adminData, setAdminData] = useState({
        name: "Admin User",
        email: "admin@campusos.edu",
        role: "System Administrator",
        institution: "CampusOS Institute of Technology",
        mobile: "+91 99887 76655"
    });

    const [editForm, setEditForm] = useState(adminData);

    const handleEditClick = () => {
        setEditForm(adminData);
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
    };

    const handleSave = () => {
        setAdminData(editForm);
        setIsEditing(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditForm(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="content-scroll fade-in">
            <div className="page-header flex-between">
                <div>
                    <h1>Admin Profile</h1>
                </div>
                {!isEditing ? (
                    <button onClick={handleEditClick} className="btn-secondary" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <Edit3 size={16} /> Edit Profile
                    </button>
                ) : (
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={handleSave} className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>Save</button>
                        <button onClick={handleCancel} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>Cancel</button>
                    </div>
                )}
            </div>

            <div className="card slide-up" style={{ maxWidth: '800px', padding: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '32px' }}>

                    <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: '#B11226', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 700 }}>
                        AD
                    </div>

                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div>
                            {isEditing ? (
                                <input name="name" value={editForm.name} onChange={handleChange} className="edit-input" style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }} />
                            ) : (
                                <h2 style={{ fontSize: '1.8rem', margin: '0 0 4px 0', color: '#111827' }}>{adminData.name}</h2>
                            )}
                            <p style={{ margin: 0, color: '#B11226', fontWeight: 600 }}>{adminData.role}</p>
                            <p style={{ margin: '4px 0 0 0', color: '#6B7280' }}>{adminData.institution}</p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '10px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', color: '#9CA3AF', marginBottom: '4px', textTransform: 'uppercase' }}>Email Address</label>
                                {isEditing ? (
                                    <input name="email" value={editForm.email} onChange={handleChange} className="edit-input" />
                                ) : (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 500 }}>
                                        <Mail size={16} color="#6B7280" /> {adminData.email}
                                    </div>
                                )}
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.85rem', color: '#9CA3AF', marginBottom: '4px', textTransform: 'uppercase' }}>Mobile Number</label>
                                {isEditing ? (
                                    <input name="mobile" value={editForm.mobile} onChange={handleChange} className="edit-input" />
                                ) : (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 500 }}>
                                        <Phone size={16} color="#6B7280" /> {adminData.mobile}
                                    </div>
                                )}
                            </div>
                        </div>

                        <button className="btn-secondary" style={{ width: 'fit-content', marginTop: '8px' }}>Change Password</button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default AdminProfile;
