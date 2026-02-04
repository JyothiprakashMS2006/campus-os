import React from 'react';
import { Award, Download, Share2 } from 'lucide-react';
import '../StudentDashboard.css';

import { mockStudentData } from '../../data/mockData';

const Certificates = () => {
    const certs = mockStudentData.certificates;

    return (
        <div className="content-scroll fade-in">
            <div className="page-header">
                <h1>Certificates & Achievements</h1>
                <p>Your earned credentials and recognition.</p>
            </div>

            <div className="certificates-grid mt-6">
                {certs.map((cert, index) => (
                    <div key={cert.id} className="cert-card scale-in" style={{ animationDelay: `${index * 100}ms` }}>
                        <div className="cert-preview">
                            <Award size={48} className="cert-icon-placeholder" />
                            <div className="cert-overlay">
                                <button className="icon-btn-light"><Download size={20} /></button>
                                <button className="icon-btn-light"><Share2 size={20} /></button>
                            </div>
                        </div>
                        <div className="cert-details">
                            <h3>{cert.title}</h3>
                            <p className="issuer">Issued by {cert.issuer}</p>
                            <span className="date">{cert.date}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Certificates;
