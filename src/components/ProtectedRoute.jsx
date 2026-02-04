import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { currentUser, userRole, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return <div className="loading-screen">Loading...</div>; // Or a spinner component
    }

    if (!currentUser) {
        // Redirect to login if not authenticated
        return <Navigate to="/" state={{ from: location }} replace />;
    }

    // New: Wait for role to be loaded. 
    // If we have a user but no role yet, we are likely fetching it.
    if (currentUser && !userRole) {
        return <div className="loading-screen" style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.2rem',
            color: '#374151'
        }}>
            Initializing User Profile...
        </div>;
    }

    if (allowedRoles && !allowedRoles.includes(userRole)) {
        // Redirect if role doesn't match
        // You might want to redirect to their specific dashboard instead of login
        // But for now, let's just go to root or a "unauthorized" page
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;
