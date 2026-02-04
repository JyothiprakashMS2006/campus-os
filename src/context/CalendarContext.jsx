import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CalendarContext = createContext();

export function useCalendar() {
    return useContext(CalendarContext);
}

export function CalendarProvider({ children }) {
    const { userRole } = useAuth();

    // Initial Example Data
    const initialEvents = [
        { id: 1, title: 'Semester Begins', date: '2026-02-10', type: 'academic', description: 'Spring Semester 2026 commences.' },
        { id: 2, title: 'Mid-Sem Exams', date: '2026-03-15', type: 'exam', description: 'Mid-semester examinations for all years.' },
        { id: 3, title: 'Holi Holiday', date: '2026-03-04', type: 'holiday', description: 'College closed for Holi.' },
        { id: 4, title: 'Tech Fest', date: '2026-04-10', type: 'event', description: 'Annual Technical Festival - Technova.' },
        { id: 5, title: 'End Sem Exams', date: '2026-05-20', type: 'exam', description: 'Final examinations start.' },
    ];

    const [events, setEvents] = useState(initialEvents);

    // Sort events by date
    const sortedEvents = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));

    const addEvent = (event) => {
        if (userRole !== 'admin') return;
        const newEvent = { ...event, id: Date.now() };
        setEvents(prev => [...prev, newEvent]);
    };

    const deleteEvent = (id) => {
        if (userRole !== 'admin') return;
        setEvents(prev => prev.filter(e => e.id !== id));
    };

    const value = {
        events: sortedEvents,
        addEvent,
        deleteEvent
    };

    return (
        <CalendarContext.Provider value={value}>
            {children}
        </CalendarContext.Provider>
    );
}
