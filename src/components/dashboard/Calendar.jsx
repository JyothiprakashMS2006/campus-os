import React, { useState } from 'react';
import { Calendar as CalIcon, Book, Sun, Flag, Plus, Trash2, Clock } from 'lucide-react';
import { useCalendar } from '../../context/CalendarContext';
import { useAuth } from '../../context/AuthContext';

const Calendar = () => {
    const { events, addEvent, deleteEvent } = useCalendar();
    const { userRole } = useAuth();
    const [showModal, setShowModal] = useState(false);
    const [newEvent, setNewEvent] = useState({ title: '', date: '', type: 'academic', description: '' });

    const getIcon = (type) => {
        switch (type) {
            case 'exam': return <Book size={20} className="text-red-500" style={{ color: '#DC2626' }} />;
            case 'holiday': return <Sun size={20} className="text-orange-500" style={{ color: '#EA580C' }} />;
            case 'event': return <Flag size={20} className="text-blue-500" style={{ color: '#2563EB' }} />;
            default: return <CalIcon size={20} className="text-green-500" style={{ color: '#16A34A' }} />;
        }
    };

    const getBadgeColor = (type) => {
        switch (type) {
            case 'exam': return '#FEE2E2'; // Red
            case 'holiday': return '#FFF7ED'; // Orange
            case 'event': return '#DBEAFE'; // Blue
            default: return '#DCFCE7'; // Green
        }
    };

    const handleAdd = () => {
        if (!newEvent.title || !newEvent.date) return;
        addEvent(newEvent);
        setShowModal(false);
        setNewEvent({ title: '', date: '', type: 'academic', description: '' });
    };

    return (
        <div className="content-scroll fade-in" style={{ padding: '24px' }}>
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1>Academic Calendar</h1>
                    <p>Upcoming events, exams, and holidays.</p>
                </div>
                {userRole === 'admin' && (
                    <button onClick={() => setShowModal(true)} className="btn-primary" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <Plus size={18} /> Add Event
                    </button>
                )}
            </div>

            <div className="list-items" style={{ marginTop: '24px' }}>
                {events.map((event) => (
                    <div
                        key={event.id}
                        className="section-card slide-up"
                        style={{
                            padding: '20px',
                            marginBottom: '16px',
                            background: '#fff',
                            borderLeft: `4px solid ${event.type === 'exam' ? '#DC2626' : event.type === 'holiday' ? '#EA580C' : event.type === 'event' ? '#2563EB' : '#16A34A'}`
                        }}
                    >
                        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                            {/* Date Badge */}
                            <div style={{
                                minWidth: '60px', textAlign: 'center',
                                padding: '8px', borderRadius: '8px',
                                background: '#F3F4F6', color: '#374151',
                                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <span style={{ fontSize: '1.2rem', fontWeight: 700, display: 'block' }}>{new Date(event.date).getDate()}</span>
                                <span style={{ fontSize: '0.8rem', textTransform: 'uppercase' }}>{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                            </div>

                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                                    <h3 style={{ fontSize: '1.1rem', margin: 0, fontWeight: 600 }}>{event.title}</h3>
                                    <span style={{
                                        fontSize: '0.75rem', padding: '4px 10px', borderRadius: '20px',
                                        background: getBadgeColor(event.type),
                                        color: event.type === 'exam' ? '#DC2626' : event.type === 'holiday' ? '#EA580C' : event.type === 'event' ? '#2563EB' : '#16A34A',
                                        fontWeight: 600, textTransform: 'capitalize', display: 'flex', alignItems: 'center', gap: '6px'
                                    }}>
                                        {getIcon(event.type)} {event.type}
                                    </span>
                                </div>
                                <p style={{ margin: 0, color: '#4B5563', fontSize: '0.95rem' }}>{event.description}</p>
                            </div>

                            {userRole === 'admin' && (
                                <button onClick={() => deleteEvent(event.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#EF4444', opacity: 0.6, transition: '0.2s' }}>
                                    <Trash2 size={18} />
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Admin Add Modal */}
            {showModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(0,0,0,0.5)', zIndex: 1000,
                    display: 'flex', justifyContent: 'center', alignItems: 'center'
                }}>
                    <div style={{
                        background: '#fff', width: '400px', padding: '24px', borderRadius: '16px',
                        boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                    }}>
                        <h2 style={{ marginTop: 0 }}>Add New Event</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <input
                                type="text"
                                placeholder="Event Title"
                                value={newEvent.title}
                                onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
                                style={{ padding: '10px', borderRadius: '8px', border: '1px solid #D1D5DB' }}
                            />
                            <input
                                type="date"
                                value={newEvent.date}
                                onChange={e => setNewEvent({ ...newEvent, date: e.target.value })}
                                style={{ padding: '10px', borderRadius: '8px', border: '1px solid #D1D5DB' }}
                            />
                            <select
                                value={newEvent.type}
                                onChange={e => setNewEvent({ ...newEvent, type: e.target.value })}
                                style={{ padding: '10px', borderRadius: '8px', border: '1px solid #D1D5DB' }}
                            >
                                <option value="academic">Academic</option>
                                <option value="exam">Exam</option>
                                <option value="holiday">Holiday</option>
                                <option value="event">Event</option>
                            </select>
                            <textarea
                                placeholder="Description"
                                value={newEvent.description}
                                onChange={e => setNewEvent({ ...newEvent, description: e.target.value })}
                                rows={3}
                                style={{ padding: '10px', borderRadius: '8px', border: '1px solid #D1D5DB', resize: 'none' }}
                            />
                            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '10px' }}>
                                <button onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                                <button onClick={handleAdd} className="btn-primary">Add Event</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Calendar;
