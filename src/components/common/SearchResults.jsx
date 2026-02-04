import React from 'react';
import { User, BookOpen, Building, GraduationCap, ChevronRight } from 'lucide-react';

const SearchResults = ({ results, onSelect }) => {
    if (!results || Object.keys(results).length === 0) return null;

    const getIcon = (type) => {
        switch (type) {
            case 'student': return <User size={16} />;
            case 'faculty': return <GraduationCap size={16} />;
            case 'course': return <BookOpen size={16} />;
            case 'department': return <Building size={16} />;
            default: return <ChevronRight size={16} />;
        }
    };

    const hasNoResults = Object.values(results).every(arr => arr.length === 0);

    if (hasNoResults) {
        return (
            <div className="search-results-dropdown fade-in" style={{
                position: 'absolute', top: '100%', left: 0, right: 0,
                background: '#fff', borderRadius: '8px', zIndex: 100,
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                marginTop: '8px', padding: '16px', textAlign: 'center', color: '#6B7280'
            }}>
                No results found.
            </div>
        );
    }

    return (
        <div className="search-results-dropdown fade-in" style={{
            position: 'absolute', top: '100%', left: 0, right: 0,
            background: '#fff', borderRadius: '12px', zIndex: 100,
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            marginTop: '8px', overflow: 'hidden', border: '1px solid #E5E7EB'
        }}>
            {Object.entries(results).map(([category, items]) => (
                items.length > 0 && (
                    <div key={category}>
                        <div style={{
                            padding: '8px 16px', background: '#F9FAFB',
                            fontSize: '0.75rem', fontWeight: 600, color: '#6B7280',
                            textTransform: 'uppercase', letterSpacing: '0.05em'
                        }}>
                            {category}
                        </div>
                        {items.map((item) => (
                            <div
                                key={item.id}
                                onClick={() => onSelect(item)}
                                style={{
                                    padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '12px',
                                    cursor: 'pointer', borderBottom: '1px solid #F3F4F6', transition: 'background 0.2s'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.background = '#F3F4F6'}
                                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                            >
                                <div style={{
                                    padding: '8px', borderRadius: '8px',
                                    background: category === 'students' ? '#E0F2FE' : category === 'faculty' ? '#FFEDD5' : '#DCFCE7',
                                    color: category === 'students' ? '#0369A1' : category === 'faculty' ? '#C2410C' : '#15803D'
                                }}>
                                    {getIcon(item.type)}
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.95rem', fontWeight: 500, color: '#111827' }}>{item.name}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#6B7280' }}>{item.detail}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                )
            ))}
        </div>
    );
};

export default SearchResults;
