import React, { useState, useEffect } from 'react';
import { BookOpen, Folder, Calendar, Layers, Plus, Edit3, Trash2 } from 'lucide-react';
import {
    getDepartments, addDepartment, deleteDepartment,
    getCourses, addCourse, deleteCourse
} from '../../services/adminService';

const AcademicManagement = () => {
    const [departments, setDepartments] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [depts, crs] = await Promise.all([getDepartments(), getCourses()]);
                setDepartments(depts);
                setCourses(crs);
            } catch (error) {
                console.error("Failed to fetch academic data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleAddDept = async () => {
        const name = prompt("Enter Department Name (e.g., Computer Science):");
        if (!name) return;
        const head = prompt("Enter Head of Department Name:", "Dr. Not Assigned");

        try {
            const newDept = await addDepartment({ name, head, createdAt: new Date().toISOString() });
            setDepartments([...departments, newDept]);
        } catch (error) {
            alert("Failed to add department");
        }
    };

    const handleDeleteDept = async (id) => {
        if (!confirm("Are you sure you want to delete this department?")) return;
        try {
            await deleteDepartment(id);
            setDepartments(departments.filter(d => d.id !== id));
        } catch (error) {
            console.error(error);
        }
    };

    const handleAddCourse = async () => {
        const name = prompt("Enter Course Name:");
        if (!name) return;
        const credits = prompt("Enter Credits:", "3");

        try {
            const newCourse = await addCourse({ name, credits, createdAt: new Date().toISOString() });
            setCourses([...courses, newCourse]);
        } catch (error) {
            alert("Failed to add course");
        }
    };

    const handleDeleteCourse = async (id) => {
        if (!confirm("Delete this course?")) return;
        try {
            await deleteCourse(id);
            setCourses(courses.filter(c => c.id !== id));
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="content-scroll fade-in">
            <div className="page-header flex-between">
                <div>
                    <h1>Academic Management</h1>
                    <p>Manage departments, courses, and academic structures.</p>
                </div>
                <button className="btn-primary" onClick={handleAddDept}>
                    <Plus size={18} /> Add New Department
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>

                {/* Departments Section */}
                <div className="card slide-up">
                    <div className="flex-between" style={{ marginBottom: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ padding: '8px', background: '#F0F9FF', borderRadius: '8px', color: '#0EA5E9' }}><BuildingIcon size={20} /></div>
                            <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Departments</h2>
                        </div>
                        <button className="icon-btn" onClick={handleAddDept}><Plus size={18} /></button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {departments.length === 0 && <p style={{ color: '#999', fontSize: '0.9rem' }}>No active departments.</p>}
                        {departments.map((dept) => (
                            <div key={dept.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', alignItems: 'center' }}>
                                <div>
                                    <span style={{ fontWeight: 500, color: '#374151', display: 'block' }}>{dept.name}</span>
                                    <span style={{ fontSize: '0.8rem', color: '#6B7280' }}>Head: {dept.head}</span>
                                </div>
                                <button onClick={() => handleDeleteDept(dept.id)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#EF4444' }}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Courses Section */}
                <div className="card slide-up" style={{ animationDelay: '100ms' }}>
                    <div className="flex-between" style={{ marginBottom: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ padding: '8px', background: '#ecfdf5', borderRadius: '8px', color: '#10B981' }}><BookOpen size={20} /></div>
                            <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Active Courses</h2>
                        </div>
                        <button className="icon-btn" onClick={handleAddCourse}><Plus size={18} /></button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {courses.map((course) => (
                            <div key={course.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', alignItems: 'center' }}>
                                <span style={{ fontWeight: 500, color: '#374151' }}>{course.name}</span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <span style={{ fontSize: '0.8rem', color: '#B11226', fontWeight: 600 }}>{course.credits} Credits</span>
                                    <button onClick={() => handleDeleteCourse(course.id)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#EF4444' }}>
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Semesters & Sections */}
                <div className="card slide-up" style={{ animationDelay: '200ms' }}>
                    <div className="flex-between" style={{ marginBottom: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ padding: '8px', background: '#fffbeb', borderRadius: '8px', color: '#f59e0b' }}><Layers size={20} /></div>
                            <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Semesters</h2>
                        </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                            <div key={sem} style={{ padding: '16px', background: '#F9FAFB', borderRadius: '8px', textAlign: 'center', border: '1px solid #E5E7EB' }}>
                                <span style={{ fontWeight: 700, color: '#4B5563' }}>Sem {sem}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

// Helper Icon
const BuildingIcon = ({ size, color }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="9" y1="22" x2="9" y2="22.01"></line><line x1="15" y1="22" x2="15" y2="22.01"></line><line x1="9" y1="18" x2="9" y2="18.01"></line><line x1="15" y1="18" x2="15" y2="18.01"></line><line x1="9" y1="14" x2="9" y2="14.01"></line><line x1="15" y1="14" x2="15" y2="14.01"></line><line x1="9" y1="10" x2="9" y2="10.01"></line><line x1="15" y1="10" x2="15" y2="10.01"></line><line x1="9" y1="6" x2="9" y2="6.01"></line><line x1="15" y1="6" x2="15" y2="6.01"></line></svg>
);

export default AcademicManagement;
