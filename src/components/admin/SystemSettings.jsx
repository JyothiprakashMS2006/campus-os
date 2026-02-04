import React from 'react';
import { ToggleLeft, Calendar, Shield, Palette, Database, Save } from 'lucide-react';

const SystemSettings = () => {
    return (
        <div className="content-scroll fade-in">
            <div className="page-header">
                <h1>System Settings</h1>
                <p>Configure global system preferences and rules.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px', maxWidth: '800px' }}>

                {/* General Settings */}
                <div className="card slide-up">
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Palette size={20} color="#B11226" /> Theme & Branding
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div className="flex-between">
                            <span style={{ color: '#374151' }}>Platform Name</span>
                            <input type="text" defaultValue="CampusOS" style={{ padding: '8px', border: '1px solid #D1D5DB', borderRadius: '6px', width: '200px' }} />
                        </div>
                        <div className="flex-between">
                            <span style={{ color: '#374151' }}>Primary Color</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ width: '20px', height: '20px', background: '#B11226', borderRadius: '4px', border: '1px solid #D1D5DB' }}></div>
                                <span style={{ fontFamily: 'monospace', color: '#6B7280' }}>#B11226</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Permissions */}
                <div className="card slide-up" style={{ animationDelay: '100ms' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Shield size={20} color="#B11226" /> Role Permissions
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {[
                            'Allow Faculty to edit Attendance after 24hrs',
                            'Allow Students to print Bonafide directly',
                            'Enable Guest User access'
                        ].map((perm, i) => (
                            <div key={i} className="flex-between">
                                <span style={{ color: '#374151' }}>{perm}</span>
                                <ToggleLeft size={32} color={i === 0 ? '#D1D5DB' : '#B11226'} style={{ cursor: 'pointer', transform: i === 0 ? 'none' : 'rotate(180deg)' }} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Data Backup */}
                <div className="card slide-up" style={{ animationDelay: '200ms' }}>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Database size={20} color="#B11226" /> Data Backup
                    </h2>
                    <p style={{ color: '#6B7280', fontSize: '0.9rem', marginBottom: '16px' }}>Last backup: Today, 04:00 AM (Auto)</p>
                    <button className="btn-secondary">Backup Now</button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
                    <button className="btn-primary">
                        <Save size={18} /> Save Changes
                    </button>
                </div>

            </div>
        </div>
    );
};

export default SystemSettings;
